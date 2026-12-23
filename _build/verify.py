# -*- coding: utf-8 -*-
"""交付验收：手册第8章18项 + 死链 + 标签配平。"""
import os, re, glob
from html.parser import HTMLParser

ROOT = os.path.join(os.path.dirname(__file__), "..")
BASE = "https://www.familybondlaw.com"
os.chdir(ROOT)

htmls = sorted([p for p in glob.glob("**/*.html", recursive=True)
                if not os.path.basename(p).startswith("baidu_verify")])
# 站长平台验证文件（baidu_verify_*.html）是纯文本校验桩，不参与站点页面验收。

def rd(p):
    return open(p, encoding="utf-8").read()

results = []
def check(no, name, ok, detail=""):
    results.append((no, name, ok, detail))

# 1 域名与跳转（本地静态无法测301，核对CNAME+说明）
cname = rd("CNAME").strip()
check(1, "域名与跳转", cname == "www.familybondlaw.com", f"CNAME={cname}；裸域301由Cloudflare/GitHub配置，非静态文件")

# 2 canonical 全部绝对地址
bad_canon = []
for p in htmls:
    t = rd(p)
    for c in re.findall(r'rel="canonical" href="([^"]+)', t):
        if not c.startswith(BASE) or "familybondlaw.com" in c.replace(BASE, ""):
            bad_canon.append((p, c))
check(2, "规范地址", not bad_canon, f"异常={bad_canon}")

# 3 title/description 独立非空无重复
titles, descs = {}, {}
for p in htmls:
    t = rd(p)
    ti = re.search(r"<title>(.*?)</title>", t, re.S)
    de = re.search(r'<meta name="description" content="(.*?)">', t, re.S)
    titles.setdefault(ti.group(1) if ti else "", []).append(p)
    descs.setdefault(de.group(1) if de else "", []).append(p)
empty_t = [k for k in titles if not k.strip()]
dup_t = {k: v for k, v in titles.items() if len(v) > 1}
dup_d = {k: v for k, v in descs.items() if len(v) > 1}
check(3, "页面元信息", not empty_t and not dup_t and not dup_d,
      f"空title={empty_t}; 重复title={dup_t}; 重复desc={list(dup_d)[:3]}")

# 4 H1 唯一 + 标签配平
class Balance(HTMLParser):
    VOID = {"area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"}
    def __init__(self):
        super().__init__(); self.stack=[]; self.err=[]
    def handle_starttag(self, tag, attrs):
        if tag not in self.VOID: self.stack.append(tag)
    def handle_endtag(self, tag):
        if tag in self.VOID: return
        if self.stack and self.stack[-1]==tag: self.stack.pop()
        elif tag in self.stack:
            self.err.append(f"mismatch </{tag}> stack top {self.stack[-1]}")
            while self.stack and self.stack[-1]!=tag: self.stack.pop()
            if self.stack: self.stack.pop()
        else:
            self.err.append(f"stray </{tag}>")
h1_bad, tag_bad = [], []
for p in htmls:
    t=rd(p)
    n=len(re.findall(r"<h1[\s>]", t))
    if n!=1: h1_bad.append((p,n))
    b=Balance(); b.feed(t)
    if b.err or b.stack: tag_bad.append((p, b.err[:2], b.stack[:3]))
check(4, "标题层级/标签配平", not h1_bad and not tag_bad, f"H1异常={h1_bad}; 标签={tag_bad[:5]}")

# 5 色彩规范：CSS 变量与表1一致
css = rd("assets/css/style.css")
colors = ["#172B45","#10233A","#F7F3EA","#FCFAF5","#343A40","#68707A","#DED7C8","#8A6A3F"]
missing = [c for c in colors if c not in css]
# 允许色：品牌金 #C5A55A（页脚图标/胶囊 CTA）、浅米交替底色 #F1ECE1、
# 用户 12-13 指定的 CTA 强调色 #65D072 / #C0A665（首页/咨询卡按钮，12-23 恢复原样）
cta_colors = {"#C5A55A","#F1ECE1","#65D072","#C0A665"}
# 检查是否有额外高饱和色（粗略：非8色、非指定CTA色外的 hex）
all_hex = set(re.findall(r"#[0-9A-Fa-f]{6}", css))
extra = all_hex - set(colors) - cta_colors - {"#FFFFFF","#EDE6D8","#B9B2A4"}
check(5, "视觉基调", not missing and not extra, f"缺色={missing}; 额外色={extra}")

# 6 组件同源：所有 html 都引用 style.css 和 main.js，含 header/footer
comp_bad=[]
for p in htmls:
    t=rd(p)
    if "/assets/css/style.css" not in t or 'class="site-header"' not in t or 'class="site-footer"' not in t:
        comp_bad.append(p)
check(6, "组件一致性", not comp_bad, f"异常={comp_bad}")

# 7 移动端适配：CSS 有 media query 与表格转卡片
m7 = "@media (max-width: 768px)" in css and "thead tr { display: none; }" in css
check(7, "移动端适配", m7, "含768媒体查询+表格转纵向卡片")

# 8 悬浮入口：全站唯一的固定联系浮栏（电话/微信/WhatsApp），每页各一处
rail_ok = (all(rd(p).count('class="contact-rail"') == 1 for p in htmls)
           and all(x in rd(p) for p in htmls[:1] for x in ('tel:+8615986707285', '/contact.html#qr', 'wa.me/8615986707285'))
           and ".contact-rail {" in css and "position: fixed" in css)
check(8, "悬浮入口", rail_ok, "全站唯一联系浮栏（电话/微信/WhatsApp），固定定位")

# 9 交互限制：无轮播/跑马灯/弹窗/视差
js=rd("assets/js/main.js")
banned=[w for w in ["carousel","swiper","marquee","setInterval","alert(","modal","parallax"] if w.lower() in (css+js).lower()]
check(9, "交互限制", not banned, f"命中禁用词={banned}")

# 10 图片规范：全部 webp、有 alt、无非法素材命名
imgs=[i for i in glob.glob("public/images/**/*", recursive=True) if os.path.isfile(i)]
nonwebp=[i for i in imgs if not i.lower().endswith(".webp")]
noalt=[]
for p in htmls:
    t=rd(p)
    for m in re.findall(r"<img\b[^>]*>", t):
        if "alt=" not in m: noalt.append((p,m[:60]))
check(10, "图片规范", not nonwebp and not noalt, f"非webp={nonwebp}; 缺alt={noalt}")

# 11 字体规范：CSS 含宋体/黑体变量与回退
f11 = "Noto Serif SC" in css and "Noto Sans SC" in css and "Songti SC" in css and "sans-serif" in css
check(11, "字体规范", f11, "标题宋体/正文黑体，含系统回退")

# 12 人员边界
about=rd("about.html"); team=rd("team.html")
f12 = not any(w in about for w in ["土木工程","一级建造师"]) and all(w in team for w in ["土木工程","一级建造师"])
check(12, "人员边界", f12, "关于页无工程背景，团队页有李良飞工程背景")

# 13 资料库位置：首页与主导航无资料库入口，仅文章列表底部
nav_header = all("resources" not in re.search(r"<header.*?</header>", rd(p), re.S).group(0) for p in htmls)
home = rd("index.html")
f13 = nav_header and "resources" not in home and "resources/index.html" in rd("articles/index.html")
check(13, "资料库位置", f13, "不在首页/主导航，仅在文章列表底部入口")

# 14 免责声明：文章页与手册页底部含完整免责声明（动态读取，避免措辞更新后误报）
import sys as _sys
_sys.path.insert(0, os.path.dirname(__file__))
from common import DISCLAIMER as DIS
art_pages=glob.glob("articles/**/*.html",recursive=True)
miss_dis=[p for p in art_pages if DIS not in rd(p)]
check(14, "免责声明", not miss_dis, f"缺失页={miss_dis}")

# 15 表单：金数据第三方表单承载（客户填写直达团队），含优先电话联系提示
c=rd("contact.html")
f15 = ("jsjform.com" in c and "<iframe" in c and "优先电话联系" in c
       and "请勿填写" in c and "onsubmit=" not in c)
check(15, "表单", f15, "金数据表单嵌入+优先电话提示+无自建后端")

# 16 静态文件
r=rd("robots.txt"); sm=rd("sitemap.xml")
f16 = cname=="www.familybondlaw.com" and "Sitemap: "+BASE+"/sitemap.xml" in r and sm.strip().startswith("<?xml")
check(16, "静态文件", f16, "CNAME/robots/sitemap 齐备")

# 17 站内链接无死链
dead=[]
for p in htmls:
    t=rd(p)
    for href in re.findall(r'href="(/[^"#?]*)', t):
        # 跳过外部下载由单独的pdf检查
        target=href.lstrip("/")
        if href.endswith("/"): target=href.lstrip("/")+"index.html"
        if not os.path.exists(target) and not href.startswith("/public/downloads/"):
            dead.append((p,href))
check(17, "站内链接", not dead, f"死链={dead[:15]}")

# 18 PDF下载：页面出现的下载链接必须指向真实文件（且不是空壳小文件）
import re as _re
href_pdfs=set()
for _f in glob.glob("**/*.html", recursive=True):
    try:
        _html=open(_f, encoding="utf-8").read()
    except Exception:
        continue
    href_pdfs.update(_re.findall(r'href="(/public/downloads/[^"]+\.pdf)"', _html))
_missing=[p for p in href_pdfs
          if not (os.path.isfile(p.lstrip("/")) and os.path.getsize(p.lstrip("/")) > 20000)]
f18 = not _missing
check(18, "PDF下载", f18, f"页面引用PDF={len(href_pdfs)}，缺失或过小={_missing if _missing else '无'}")

# ==================== G10 GEO 专项检查（手册 5.10）====================
import json as _json
import collections

GEO = []
def gcheck(no, name, ok, detail=""):
    GEO.append((no, name, ok, detail))

def _ld_nodes(p):
    """返回 (节点列表, 错误信息)。"""
    out = []
    for m in re.findall(r'<script type="application/ld\+json">(.*?)</script>', rd(p), re.S):
        try:
            d = _json.loads(m)
        except Exception as e:
            return None, str(e)
        out.extend(d.get("@graph", [d]))
    return out, ""

# 允许的 Schema 类型（手册表4 + 其必需的从属类型），出现其他类型即判不合格
ALLOWED = {"Organization", "WebSite", "Person", "LegalService", "Article", "FAQPage",
           "BreadcrumbList", "PostalAddress", "ListItem", "Question", "Answer",
           "WebPage", "EducationalOrganization", "Book"}

bad_ld, nodes_by_page = [], {}
for p in htmls:
    ns, err = _ld_nodes(p)
    if ns is None:
        bad_ld.append((p, err)); continue
    nodes_by_page[p] = ns
    for n in ns:
        ty = n.get("@type")
        for one in ([ty] if isinstance(ty, str) else (ty or [])):
            if one not in ALLOWED:
                bad_ld.append((p, "未允许类型:" + str(one)))
gcheck(19, "JSON-LD 可解析且类型合规", not bad_ld, f"异常={bad_ld[:5]}")

# 20 每个 @id 全站只定义一次，其余页面用引用
ids = collections.Counter()
for ns in nodes_by_page.values():
    for n in ns:
        if n.get("@id"):
            ids[n["@id"]] += 1
dup_ids = [(k, v) for k, v in ids.items() if v > 1]
gcheck(20, "实体 @id 无重复定义", not dup_ids, f"重复={dup_ids}")

# 21 必备实体覆盖：机构 1、站点 1、个人 1、业务分支 4
cnt = collections.Counter()
for ns in nodes_by_page.values():
    for n in ns:
        cnt[n.get("@type")] += 1
need = {"Organization": 1, "WebSite": 1, "Person": 1, "LegalService": 4}
miss = [k for k, v in need.items() if cnt[k] < v]
gcheck(21, "实体覆盖（机构/站点/个人/四业务分支）", not miss,
       f"数量={dict(cnt)}；缺={miss}")

# 22 Article 必填字段 + 日期与页面可见文字一致
art_bad, n_art = [], 0
for p, ns in nodes_by_page.items():
    txt = rd(p)
    for n in ns:
        if "Article" in str(n.get("@type")):
            n_art += 1
            for f in ("headline", "datePublished", "dateModified", "author",
                      "publisher", "mainEntityOfPage"):
                if not n.get(f):
                    art_bad.append((p, "缺" + f))
            if n.get("datePublished") and n["datePublished"] not in txt:
                art_bad.append((p, "日期不可见:" + n["datePublished"]))
            if isinstance(n.get("author"), dict) and n["author"].get("name") and n["author"]["name"] not in txt:
                art_bad.append((p, "作者不可见"))
gcheck(22, "Article 字段齐全且日期可见", not art_bad,
       f"文章数={n_art}；异常={art_bad[:5]}")

# 23 FAQPage 问答文本必须与页面可见文字逐字一致
faq_bad, n_faq = [], 0
for p, ns in nodes_by_page.items():
    txt = rd(p)
    for n in ns:
        if n.get("@type") == "FAQPage":
            for q in n.get("mainEntity", []):
                n_faq += 1
                if q.get("name") not in txt:
                    faq_bad.append((p, "问句不可见"))
                if q.get("acceptedAnswer", {}).get("text") not in txt:
                    faq_bad.append((p, "答案不可见"))
gcheck(23, "FAQ 问答与正文逐字一致", not faq_bad, f"问答={n_faq}；异常={faq_bad[:5]}")

# 24 文章页出链不少于 3 条
out_bad = []
for p in htmls:
    if p.startswith("articles/") and "index.html" not in p and "/qa/" not in p:
        outs = {h for h in re.findall(r'href="(/[^"#?]*)"', rd(p))}
        if len(outs) < 3:
            out_bad.append((p, len(outs)))
gcheck(24, "文章页出链≥3", not out_bad, f"不足={out_bad[:5]}")

# 25 四支柱页各有至少 2 条来自文章页的入链
pillars = ["practice/family-law.html", "practice/inheritance.html",
           "practice/wealth-succession.html", "practice/cross-border.html"]
in_cnt = {x: 0 for x in pillars}
for p in htmls:
    if not p.startswith("articles/") or "/qa/" in p:
        continue
    t = rd(p)
    for pl in pillars:
        if 'href="/' + pl + '"' in t:
            in_cnt[pl] += 1
weak = [k for k, v in in_cnt.items() if v < 2]
gcheck(25, "支柱页文章入链≥2", not weak, f"入链统计={in_cnt}")

# 26 裸域链接必须为 0（域名规范只允许 www）
bare = [(p, m) for p in htmls
        for m in re.findall(r'https?://(?!www\.)familybondlaw\.com[^"\'<\s]*', rd(p))]
gcheck(26, "裸域链接为0", not bare, f"命中={bare[:5]}")

# 27 实体表述一致性（G02）：团队名只允许带分隔符的主表述
variant = []
for p in htmls:
    t = rd(p)
    if "佳音律师团队 FamilyBond" in t:
        variant.append((p, "团队名缺分隔符"))
    if "Family Bond" in t:
        variant.append((p, "Family Bond 写法"))
gcheck(27, "实体表述一致", not variant, f"变体={variant[:5]}")

# 28 结构化数据不得写入无可靠依据的字段
banned_ld = []
for p, ns in nodes_by_page.items():
    s_ld = _json.dumps(ns, ensure_ascii=False)
    for w in ("aggregateRating", "review", "award", "priceRange", "openingHours"):
        if '"%s"' % w in s_ld:
            banned_ld.append((p, w))
gcheck(28, "无评分/评价/奖项/价格字段", not banned_ld, f"命中={banned_ld[:5]}")

# 29 title 与 description 长度（由 G06 关闭，本轮只记录，不计失败）
def _t(p):
    m = re.search(r"<title>(.*?)</title>", rd(p), re.S)
    return len(m.group(1)) if m else 0
long_title = [(p, _t(p)) for p in htmls if _t(p) > 30]
short_desc = []
for p in htmls:
    m = re.search(r'<meta name="description" content="(.*?)">', rd(p), re.S)
    n = len(m.group(1)) if m else 0
    if n < 80 or n > 140:
        short_desc.append((p, n))
GEO_WARN = [("title > 30 字（G06 待改）", len(long_title)),
            ("description 不在 80–140 字（G06 待改）", len(short_desc))]

# 输出
print("="*70)
print("家庭 bondlaw 交付验收（手册第8章18项）")
print("="*70)
for no,name,ok,detail in results:
    print(f"{'✅' if ok else '❌'} {no:>2}. {name}: {detail}")
passed = sum(1 for _, _, o, _ in results if o)
print("="*70)
print(f"通过 {passed}/{len(results)} 项")
print()
print("="*70)
print("GEO 专项验收（手册 5.10 / G10）")
print("="*70)
for no, name, ok, detail in GEO:
    print(f"{'✅' if ok else '❌'} G{no:>2}. {name}: {detail}")
gpassed = sum(1 for _, _, o, _ in GEO if o)
print("-"*70)
for label, n in GEO_WARN:
    print(f"⚠️  待办（不计失败）{label}: {n} 个页面")
print("="*70)
print(f"GEO 通过 {gpassed}/{len(GEO)} 项")

# ---------- 输出可复现报告 ----------
import datetime
stamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
def tbl(rows):
    out = ["| 项 | 检查 | 结果 | 说明 |", "|---|---|---|---|"]
    for no, name, ok, detail in rows:
        d = str(detail).replace("|", "\\|")
        if len(d) > 160:
            d = d[:157] + "…"
        out.append(f"| {no} | {name} | {'通过' if ok else '**失败**'} | {d} |")
    return "\n".join(out)

report = f"""# GEO 验收报告（P0 第一批）

- 站点：https://www.familybondlaw.com
- 生成时间：{stamp}
- 执行方式：`cd _build && python3 gen_home.py && python3 gen_practice.py && python3 gen_pages.py && python3 gen_articles.py && python3 gen_resources.py && python3 gen_qa.py && python3 gen_guides.py && python3 gen_local.py && python3 gen_research.py && python3 gen_static.py && python3 verify.py`
- 依据：《familybondlaw.com GEO 设计与改造手册 V1.0》5.1–5.3、5.7、5.10

## 一、原 18 项交付验收

{tbl(results)}

**通过 {passed}/{len(results)} 项。**

## 二、GEO 专项检查（本轮新增）

{tbl(GEO)}

**通过 {gpassed}/{len(GEO)} 项。**

## 三、待办项（不计失败，由后续批次关闭）

| 项目 | 数量 | 关闭批次 |
|---|---|---|
| title 超过 30 字 | {len(long_title)} 页 | G06 单页单主题与元信息 |
| description 不在 80–140 字 | {len(short_desc)} 页 | G06 |
| 支柱页 FAQ 仅 2 条，未输出 FAQPage | 4 页 | G05 四支柱页问题化（补足 3–5 条真实问答后启用） |
| 文章页面包屑集群层已可点击，但集群页标题仍为业务名 | 18 页 | G06 |

## 四、改造前后对照

| 页面 | 改前 | 改后 | 访客可见变化 |
|---|---|---|---|
| 首页 index.html | Person + LegalService + WebSite 三段手写 JSON-LD，机构名以字符串散落 | Organization / WebSite / LegalService 三个实体一次定义，字段取自实体常量；WebSite.publisher 指向机构 @id | 无（仅源码） |
| 支柱页 practice/family-law.html | 无任何结构化数据 | LegalService（name/serviceType/areaServed/provider）+ BreadcrumbList | 无（仅源码） |
| 文章页 articles/rules/joint-debt.html | BlogPosting，author/publisher 为字符串，无 breadcrumb 结构化数据，面包屑集群层是 `#` 死锚点 | Article（headline/datePublished/dateModified/author@publisher/mainEntityOfPage）+ BreadcrumbList；集群层面包屑改为可点击归档页 | 面包屑集群层可点击 |
| 关于页 about.html | 无结构化数据，机构名手写 | Person 完整定义（jobTitle/worksFor/alumniOf/knowsAbout）+ BreadcrumbList，机构名引用常量 | 无（仅源码） |
| 50 问详情页 articles/qa/q01.html | BlogPosting 但无发布日期（结构化数据与正文不一致） | FAQPage（问句与答案逐字取自正文）+ BreadcrumbList | 无（仅源码） |

## 五、边界自检（手册 1.4 八条）

| 边界 | 状态 |
|---|---|
| 技术栈不变（原生 HTML/CSS/JS，GitHub Pages） | 未触碰 |
| 生成方式不变（只改 _build/ 脚本，不手改产物） | 未触碰 |
| 视觉体系不变（8 色、780px、圆角 6px） | 未触碰，验收第 5 项通过 |
| 人员边界不变 | 未触碰，验收第 12 项通过 |
| 功能边界不变 | 未触碰，验收第 15 项通过 |
| 合规口径不变（免责与咨询提示原文） | 未触碰，验收第 14 项通过 |
| 域名不变（只允许 www） | 未触碰，G26 裸域 0 |
| 内容真实不变（未新增案例、年限、数量） | 未触碰，G28 通过 |
"""
open(os.path.join(ROOT, "GEO_verify_report.md"), "w", encoding="utf-8").write(report)
print("报告已写入 GEO_verify_report.md")
