# -*- coding: utf-8 -*-
"""站点公共组件生成器 —— 保证全站 header/footer/nav/meta 同源。
依据手册 3.5 / 4.1 / 4.2 / 4.3 / 4.4。
"""
# ============================================================================
# G02 实体常量区（手册 5.2）：全站对同一实体只允许一套主表述。
# 页面文本、页脚、结构化数据一律引用此处，禁止在各生成脚本里手写变体。
# 未核实数据（执业年限、案件数量、客户数量、胜诉率）不得新增常量。
# ============================================================================
CANONICAL_BASE = "https://www.familybondlaw.com"
BASE = CANONICAL_BASE  # 兼容既有引用
SITE_NAME = "康雪崧律师｜佳音律师团队"   # 品牌主次：律师个人IP第一，服务团队第二；FamilyBond仅作辅助视觉品牌
BRAND = SITE_NAME     # 兼容既有引用，二者必须同值
CSS_VERSION = "20261224a"   # 每次改 style.css 或全站模板后递增，避免 Cloudflare 缓存旧版

# Cloudflare Web Analytics（手动安装，域名锁定 token；仅匿名页面浏览，无 Cookie／个人标识）
ANALYTICS_SNIPPET = """<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "532c60a8a878409e8ebb4faefc17299a"}'></script><!-- End Cloudflare Web Analytics -->"""
# G06：title 品牌段单独常量，突出自然人律师 IP；与机构/站点名 SITE_NAME 分开，互不影响。
TITLE_BRAND = "康雪崧律师"                      # 全站 title 品牌段（团队页除外）
TEAM_TITLE_BRAND = "佳音律师团队｜康雪崧律师领衔"  # 团队页 title 品牌段（唯一例外）
# 站长平台验证：百度搜索资源平台「HTML 标签验证」，与根目录验证文件互为备用通道。
BAIDU_SITE_VERIFICATION = "codeva-yxwddvd1be"
# 头条搜索（字节跳动）站长平台「HTML 标签验证」，与百度验证互不冲突，同在 head 输出。
BYTEDANCE_VERIFICATION = "+B4Vb2J7Hx/wttFBbgLN"
# Bing Webmaster Tools「HTML Meta Tag」验证（Bing 索引喂 ChatGPT 搜索，GEO 关键通道）。
BING_VERIFICATION = "B5BEC6900A891473103A54434D59FC19"
# IndexNow 密钥（Bing 后台生成）：根目录 <密钥>.txt 内容即密钥，用于即时推送 URL。
BING_INDEXNOW_KEY = "5ad7d18df9994f66a97f187621a13931"
# 搜狗搜索资源平台「HTML 标签验证」：注意 meta name 用下划线 sogou_site_verification（非连字符）。
SOGOU_VERIFICATION = "jUO2wN3I8S"
# 神马搜索（阿里系 UC/夸克）「代码验证」：meta name 用连字符，content 含下划线+时间戳。
SHENMA_VERIFICATION = "aa21cd9aebcf6424f2d587ad7cba186d_1797222435"
LEGAL_NAME = "上海功承瀛泰（深圳）律师事务所"            # 执业机构全称
LAWYER_NAME = "康雪崧"                                # 自然人姓名（Schema 用）
LAWYER_LABEL = "康雪崧律师"                            # 正文首次出现称谓
LAWYER_TITLE = "合伙人"
CITY = "深圳"
# 律师执业证号（依据：广东省司法厅《准予变更律师执业机构决定书》粤司律许决字〔2026〕(02)13089 号，
# 深圳市司法局公开附件）。作为 Person.identifier 输出，供 AI 与官方文件交叉核验身份。
LAWYER_LICENSE_NO = "14403201411015550"
# 工作语言（与关于页「工作语言：中文 · 英文 · 粤语」同源，按 BCP 47 标注）
LAWYER_LANGS = ["zh-Hans", "en", "yue"]
# 实体同一性参照（sameAs）：只收录内容与现状一致的权威页面。
# 华律网、法律快车等第三方页面仍标注旧执业机构（京师、瀛尊）或将性别标错，关联会强化过时属性，
# 故不列入；律所官网个人页与司法厅决定书用于确立「同一人」并交叉印证执业机构与执业证号。
LAWYER_SAMEAS = [
    "https://www.wintell.cn/#/person/legacy-card-836356929736773",
    "https://sf.sz.gov.cn/attachment/1/1737/1737666/12926510.pdf",
    "https://baike.baidu.com/item/康雪崧",
]
# 人物实体描述：仅使用 about 页正文已有事实，供 AI 抽取人物概要。
LAWYER_DESC = (
    f"{LAWYER_NAME}律师，{LEGAL_NAME}合伙人，{SITE_NAME.split('｜')[0]}创始人，在深圳执业，"
    "专注婚姻家事、继承与家族财富传承领域的诉讼与非诉讼事务。服务对象以高净值个人、"
    "家族企业与大湾区跨境家庭为主，办理涉境内上市公司股权、跨境不动产、非婚生子女继承等"
    "复杂家事争议。兼任哈尔滨师范大学硕士研究生校外导师、广州职业技术大学校外辅导员。"
    "工作语言：中文、英文、粤语。"
)
SERVICE_AREA = "婚姻家事、继承与家族财富传承"

# 联系与执业信息（来源：康雪崧_官网登载信息表.xlsx + 历史工作记录）
# 办公电话为登载表所列律所座机；手机/WhatsApp 为历史确认的咨询电话
PHONE_OFFICE = "+86 755 2360 5996"
PHONE_MOBILE = "159 8670 7285"
WHATSAPP = "https://wa.me/8615986707285"
WHATSAPP_QR = "/public/images/whatsapp-qr.webp"
WECHAT_QR = "/public/images/wechat-qr.webp"
HERO_BG = "/public/images/hero-study.webp"  # 首屏静态主视觉（法律书房，非轮播）

# 专业进修与荣誉证书（静态展示，不使用灯箱/弹窗，避免手册交互红线）
# 均为康雪崧律师本人取得的培训结业/荣誉证明；身份证号等敏感信息已在图片中打码
CERTS = [
    ("sz-lawyers-estate-admin", "深圳市律师协会 · 遗产管理人律师备案证书",
     "经技能培训考核和综合评定，纳入深圳市律师协会遗产管理人律师库（第一批）成员名单，2021 年 2 月备案。"),
    ("sz-lawyers-committee-award", "深圳市律师协会 · 专业委优秀委员荣誉证书",
     "荣获 2023 年度深圳市律师协会专业委优秀委员，深圳市律师协会 2024 年 4 月颁发。"),
    ("sjtu-family-wealth", "上海交通大学凯原法学院 · 结业证书",
     "参加深圳市律师协会第十三期青年律师研修班（婚姻家事与家族财富方向），2020 年 12 月结业。"),
    ("wuhan-u-training", "武汉大学 · 培训结业证书",
     "深圳律师雄鹰展翅计划第四期团队带头人能力提升训练营，计 36 学时，2023 年 4 月结业。"),
    ("boshang-mba", "博商管理科学研究院 · 毕业证书",
     "进修《民企成长突破 · 总裁行动项目》课程，共 184 学时，2022 年 10 月毕业。"),
    ("cupl-succession", "中国政法大学 · 结业证书",
     "参加中国政法大学“遗产管理人高级研修班”，完成课程学习并考核合格，2025 年 9 月结业。"),
    ("hku-fmpm-award", "香港大学中国商学院 · 荣誉证书",
     "FMPM15 班 2025 学年表彰大会“最佳知识分享奖”，2026 年 1 月。"),
    ("sz-lawyers-assoc", "深圳市律师协会 · 结业证书",
     "参加深圳律师雄鹰展翅计划第四期团队带头人能力提升训练营，2023 年 3 月至 8 月。"),
]
# 预约表单：金数据第三方表单（客户填写后直接送达团队，含微信/短信/邮件通知）
JSJ_FORM_URL = "https://qddvxjaw.jsjform.com/f/NIRIl0"
EMAIL = "kangxuesong@wintell.cn"
ADDRESS = "广东省深圳市福田区中心四路嘉里建设广场2座2001"
# 页脚地址换行保护：在路名与大厦门牌之间允许换行，门牌整体不拆，避免末位数字孤立跳行
ADDRESS_HEAD, ADDRESS_KEEP = ADDRESS[:13], ADDRESS[13:]
# 专业任职（登载信息表“社会活动”栏，作为正式登记材料，核实后上线）
PRO_QUAL = ("广东省律师协会信托与财富管理法律专业委员会委员；"
            "深圳市律师协会家族财富管理法律专业委员会委员；"
            "深圳市龙华区人民法院、深圳市宝安区人民法院特邀调解员。")
# 备案号：网站托管于 GitHub Pages（境外）+ Cloudflare，客观上无法办理大陆 ICP 备案，
# 故默认留空、页脚自动不显示。若将来迁入境内服务器并完成备案，填入备案号即自动显示。
FILING_NO = ""

# 主导航（3.1），顺序固定；2026-12-15 新增第 7 项「深圳办理口径」
NAV = [
    ("首页",         "/index.html",              "home"),
    ("专业领域",     "/practice/index.html",     "practice"),
    ("跨区域协作",   "/collaboration/index.html", "collaboration"),
    ("关于康雪崧",   "/about.html",              "about"),
    ("佳音团队",     "/team.html",               "team"),
    ("文章与观点",   "/articles/index.html",     "articles"),
    ("实务指南",   "/guides/index.html",         "guides"),
    ("联系",         "/contact.html",            "contact"),
]

# 4.4 全局复用文本
CONSULT_TIP = (
    "初步咨询不等于正式委托，律师不承诺案件结果。咨询阶段请谨慎发送身份证、"
    "不动产权证、合同、病历、银行流水等敏感证件材料。"
)
DISCLAIMER = (
    "本文基于公开法律法规、司法判例与实务经验撰写，系作者对公开资料的整理与理解，"
    "仅供普法与专业交流参考。文中内容不构成针对任何具体案件的法律意见，亦不具法律效力，"
    "不应被援引为定案依据。个案的处理取决于全部事实与证据，读者应核对相关法律文件原文，"
    "并委托律师结合具体情况单独分析。"
)


# ============================================================================
# G07 结构化数据构造函数（手册 5.7 / 8.4）
# 各页面只传参数，不手写 JSON-LD；Organization 与 WebSite 全站只定义一次，
# 其余页面用 @id 引用，避免同一实体在每页重复声明。
# 只允许使用手册表4 列出的标准类型，禁止 aggregateRating / review / award。
# ============================================================================
import json as _json

ORG_ID = CANONICAL_BASE + "/#org"
WEBSITE_ID = CANONICAL_BASE + "/#website"
PERSON_ID = CANONICAL_BASE + "/#kangxuesong"
TEAM_ID = CANONICAL_BASE + "/#team"

# 街道地址由页脚地址派生，保证与 contact 页显示的地址同源（不另写一份）
_ADDR_STREET = ADDRESS.replace("广东省", "").replace("深圳市", "", 1)
_ADDR = {
    "@type": "PostalAddress",
    "streetAddress": _ADDR_STREET,
    "addressLocality": CITY,
    "addressRegion": "广东省",
    "addressCountry": "CN",
}
_AREAS = [CITY, "粤港澳大湾区"]
_KNOWS = ["婚姻家事", "继承", "家族财富传承", "跨境家事"]


def org_node():
    """执业机构（律所）。手册要求字段：name/url/logo/address/telephone/areaServed。"""
    return {
        "@type": "Organization",
        "@id": ORG_ID,
        "name": LEGAL_NAME,
        "url": CANONICAL_BASE + "/contact.html",
        "logo": CANONICAL_BASE + "/public/images/lawyer-avatar.webp",
        "telephone": PHONE_OFFICE,
        "address": _ADDR,
        "areaServed": _AREAS,
        "founder": {"@id": PERSON_ID},
    }


def website_node():
    return {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        "url": CANONICAL_BASE + "/",
        "name": SITE_NAME,
        "inLanguage": "zh-CN",
        "publisher": {"@id": ORG_ID},
    }


def person_node(full=False):
    """律师本人。full=True 时补校友与简介（仅 about 页，且只用正文已有事实）。

    identifier / sameAs / description / knowsLanguage / address 五项为实体锚点：
    让 AI 能把「康雪崧」与司法厅决定书、律所官网、深圳执业地绑定为同一实体。
    字段值全部来自页面可见文字，不引入正文没有的事实。
    """
    n = {
        "@type": "Person",
        "@id": PERSON_ID,
        "name": LAWYER_NAME,
        "jobTitle": LAWYER_TITLE,
        "description": LAWYER_DESC,
        "identifier": LAWYER_LICENSE_NO,
        "worksFor": {"@id": ORG_ID},
        "address": _ADDR,
        "knowsLanguage": LAWYER_LANGS,
        "knowsAbout": _KNOWS,
        "sameAs": LAWYER_SAMEAS,
        "url": CANONICAL_BASE + "/about.html",
        # 图片实体绑定：让搜索引擎/AI 把形象照与「康雪崧＝功承瀛泰深圳合伙人」绑定为同一实体，
        # 抵消第三方平台留存的旧京师身份图片信号。caption 只用正文已有的事实。
        "image": {
            "@type": "ImageObject",
            "url": CANONICAL_BASE + "/public/images/lawyer-portrait.webp",
            "caption": "康雪崧律师，上海功承瀛泰（深圳）律师事务所合伙人，佳音律师团队创始人",
        },
    }
    if full:
        n["alumniOf"] = [
            {"@type": "EducationalOrganization", "name": "中山大学"},
            {"@type": "EducationalOrganization", "name": "香港大学"},
        ]
    return n


def team_node():
    """佳音律师团队（团队实体，隶属于机构）。"""
    return {
        "@type": "LegalService",
        "@id": TEAM_ID,
        "name": SITE_NAME,
        "url": CANONICAL_BASE + "/",
        "provider": {"@id": ORG_ID},
        "areaServed": _AREAS,
        "knowsAbout": _KNOWS,
    }


def service_node(name, service_type, path):
    """支柱页（业务分支）：与服务主题一一对应。"""
    return {
        "@type": "LegalService",
        "@id": CANONICAL_BASE + path + "#service",
        "name": name,
        "serviceType": service_type,
        "url": CANONICAL_BASE + path,
        "areaServed": _AREAS,
        "provider": {"@id": ORG_ID},
    }


def article_node(headline, description, path, published, modified=None,
                 article_type="Article", part_of=None, author_id=None):
    """文章页。日期只取页面可见日期，保证与正文同源。
    author_id：默认指向律师本人；本站整理类文章可传入机构 @id 以准确署名。"""
    n = {
        "@type": article_type,
        "@id": CANONICAL_BASE + path + "#article",
        "headline": headline,
        "description": description,
        "datePublished": published,
        "dateModified": modified or published,
        "inLanguage": "zh-CN",
        "author": {"@id": author_id or PERSON_ID},
        "publisher": {"@id": ORG_ID},
        "mainEntityOfPage": {"@type": "WebPage", "@id": CANONICAL_BASE + path},
    }
    if part_of:
        n["isPartOf"] = part_of
    return n


def faq_node(pairs, path):
    """pairs 为 [(问句, 答案)]，文本必须与页面可见文字逐字一致。"""
    return {
        "@type": "FAQPage",
        "@id": CANONICAL_BASE + path + "#faq",
        "mainEntity": [
            {"@type": "Question", "name": q,
             "acceptedAnswer": {"@type": "Answer", "text": a}}
            for q, a in pairs
        ],
    }


def breadcrumb_node(items, current_path):
    """items 为 [(name, href|None)]，与页面可见面包屑同一份数据源。"""
    lst = []
    for i, (name, href) in enumerate(items, 1):
        url = CANONICAL_BASE + (href if href else current_path)
        lst.append({"@type": "ListItem", "position": i, "name": name, "item": url})
    return {"@type": "BreadcrumbList", "@id": CANONICAL_BASE + current_path + "#breadcrumb",
            "itemListElement": lst}


def graph(*nodes):
    """把若干节点组装成一个 @graph，供 <script type="application/ld+json"> 输出。"""
    return _json.dumps({"@context": "https://schema.org", "@graph": list(nodes)},
                       ensure_ascii=False, indent=2)


def meta(title, description, canonical_path, keywords=""):
    """页面 <head> 元信息。canonical 一律绝对地址(3.5)。"""
    canonical = BASE + canonical_path
    kw = ('  <meta name="keywords" content="%s">\n' % keywords) if keywords else ""
    return f'''  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="baidu-site-verification" content="{BAIDU_SITE_VERIFICATION}">
  <meta name="bytedance-verification-code" content="{BYTEDANCE_VERIFICATION}">
  <meta name="msvalidate.01" content="{BING_VERIFICATION}">
  <meta name="sogou_site_verification" content="{SOGOU_VERIFICATION}">
  <meta name="shenma-site-verification" content="{SHENMA_VERIFICATION}">
  <title>{title}</title>
  <meta name="description" content="{description}">
{kw}  <link rel="canonical" href="{canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="{BRAND}">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{description}">
  <meta property="og:url" content="{canonical}">
  <meta property="og:image" content="{BASE}/public/images/og-image.jpg">
  <meta property="og:image:width" content="600">
  <meta property="og:image:height" content="600">
  <meta property="og:image:alt" content="{BRAND}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="{BASE}/public/images/og-image.jpg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="stylesheet" href="/assets/css/style.css?v={CSS_VERSION}">
  <!-- 头条搜索自动收录：访客浏览时自动推送链接给头条蜘蛛（只对头条/豆包生效，不影响百度） -->
  <script>
  (function(){{
  var el = document.createElement("script");
  el.src = "https://lf1-cdn-tos.bytegoofy.com/goofy/ttzz/push.js?debc6cb8586d73cefae8e10e3c7e9a9c4570ec78f26cce0c397f3a3c322779f58a24d2f724c31ebe20c1e4e6fba6d91caf576100b02a2870c72f38fc574066fef065d152c73bf1cbb2ebad3b5b5265d8";
  el.id = "ttzz";
  var s = document.getElementsByTagName("script")[0];
  s.parentNode.insertBefore(el, s);
  }})(window)
  </script>
'''


def header(active_key):
    """顶部导航（4.1）：桌面横排菜单；手机端品牌行 + 横向滑动栏目条 + 汉堡展开全部栏目。"""
    items = []
    strip_items = []
    for label, href, key in NAV:
        cls = ' class="active" aria-current="page"' if key == active_key else ""
        items.append(f'      <li><a href="{href}"{cls}>{label}</a></li>')
        strip_cls = ' class="strip-active" aria-current="page"' if key == active_key else ""
        strip_items.append(f'        <li><a href="{href}"{strip_cls}>{label}</a></li>')
    nav_html = "\n".join(items)
    strip_html = "\n".join(strip_items)
    return f'''<header class="site-header">
  <div class="nav-wrap">
    <a class="brand" href="/index.html">
      <img class="brand-avatar" src="/public/images/lawyer-avatar.webp" alt="康雪崧律师" width="44" height="44">
      <span class="brand-text"><span class="brand-primary">康雪崧律师</span><span class="brand-secondary">佳音律师团队</span></span>
    </a>
    <nav aria-label="主导航">
      <ul class="nav-menu" id="site-nav">
{nav_html}
      </ul>
    </nav>
  </div>
  <div class="nav-strip">
    <ul class="nav-strip-track" aria-label="快捷栏目">
{strip_html}
    </ul>
    <button class="nav-toggle" type="button" aria-label="展开全部栏目" aria-expanded="false" aria-controls="site-nav">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
'''


def cta_card(text="如果您有家事、财富传承相关法律疑问，可以预约初步咨询。",
             btn="预约初步咨询", href="/contact.html", title=None):
    """统一咨询引导卡片（4.4 按钮文案固定）。"""
    h = f'<h2>{title}</h2>' if title else ""
    return f'''<div class="container">
  <div class="cta-card">
    {h}
    <p>{text}</p>
    <p class="cta-note">首次 15 分钟电话沟通不收费，通常在 1 个工作日内回复；正式面谈按标准收取咨询费，抵扣方式以委托合同约定为准。</p>
    <a class="btn btn-primary btn-cta-green" href="{href}">{btn}</a>
  </div>
</div>
'''


def trust_block(compact=False):
    """信任状模块：把关于页已核实的真实资历与脱敏案例做成可复用卡片。

    素材全部来自 about.html 已有内容，不编造、不新增事实。
    遵守品牌排版规范：无 emoji、无装饰横线竖线、浅底色块 + 字号字重分层。
    compact=True 时用于文章页，案例精简为一行；用于栏目页/研究页时展示两则案例摘要。
    """
    if compact:
        cases = '''        <li><strong>跨境离婚与境内外财产分割</strong><span class="trust-case-meta">标的额 2 亿元 · 调解结案</span></li>
        <li><strong>非婚生子女继承纠纷（二审介入）</strong><span class="trust-case-meta">标的额 1 亿元 · 亲子关系获确认</span></li>'''
    else:
        cases = '''        <li><strong>跨境离婚与境内外财产分割</strong><span class="trust-case-meta">标的额 2 亿元 · 调解结案</span><span>一方长期定居境外并在境外先行起诉，团队在国内另行起诉，聚焦未成年子女抚养与拟上市公司股权、境外房产分割，经多轮磋商调解结案。</span></li>
        <li><strong>非婚生子女继承纠纷（二审介入）</strong><span class="trust-case-meta">标的额 1 亿元 · 亲子关系获确认</span><span>一审因证据不足驳回全部请求，团队二审介入，查实医院留存生物样本并申请司法鉴定获确认，为当事人争取到继承权益。</span></li>'''
    return f'''<section class="trust-block" aria-label="承办律师资质与案例">
  <div class="trust-lead">
    <span class="trust-kicker">关于承办律师</span>
    <p class="trust-name">{LAWYER_LABEL}　{LEGAL_NAME}合伙人</p>
    <p class="trust-desc">执业十余年（2013 年起），专注婚姻家事、继承与家族财富传承；深圳市龙华区、宝安区人民法院特邀调解员，广东省、深圳市律师协会信托与财富管理／家族财富管理法律专业委员会委员，《婚姻继承纠纷——典型案例与法律指引》主编（法律出版社，2024）。</p>
  </div>
  <div class="trust-facts">
    <span>执业证号 {LAWYER_LICENSE_NO}</span>
    <span>中山大学法学本科</span>
    <span>香港大学金融与投资管理研究生（FMPM）</span>
  </div>
  <div class="trust-cases">
    <p class="trust-cases-title">代表案例（已匿名化）</p>
    <ul>
{cases}
    </ul>
  </div>
  <p class="trust-more">标的额为客户主张金额，不代表最终结果；案件均已匿名化。更多资历与代表案例见<a href="/about.html">关于康雪崧</a>。</p>
</section>
'''


def consult_block():
    """咨询提示块（4.4），原文不得改写。"""
    return f'''<div class="quote">
  <p><strong>咨询提示</strong></p>
  <p>{CONSULT_TIP}</p>
</div>
'''


def footer():
    """页脚：三栏（专业领域/站点导航/联系与咨询）+ 底部两栏。
    定位/证号/团队/口号首页首屏已有，页脚不重复；办公地址集中在联系栏。
    联系项配金色线描图标与金色胶囊 CTA（2026-12-23 观感改版）。"""
    filing_html = f'<a href="#top" id="filing">备案号：{FILING_NO}</a>' if FILING_NO else ""
    return f'''<footer class="site-footer">
  <div class="footer-cols">
    <div class="footer-col">
      <h3>专业领域</h3>
      <ul>
        <li><a href="/practice/family-law.html">婚姻家事争议</a></li>
        <li><a href="/practice/inheritance.html">继承与遗产处理</a></li>
        <li><a href="/practice/wealth-succession.html">家族财富管理与传承</a></li>
        <li><a href="/practice/cross-border.html">大湾区跨境家事</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h3>站点导航</h3>
      <ul>
        <li><a href="/about.html">关于康雪崧</a></li>
        <li><a href="/team.html">佳音团队</a></li>
        <li><a href="/collaboration/index.html">跨区域协作</a></li>
        <li><a href="/articles/index.html">文章与观点</a></li>
        <li><a href="/guides/index.html">实务指南</a></li>
        <li><a href="/contact.html">联系</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h3>联系与咨询</h3>
      <div class="footer-contact">
        <p class="footer-contact-row"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z"/></svg><a class="footer-tel" href="tel:{PHONE_MOBILE.replace(' ', '')}">{PHONE_MOBILE}</a></p>
        <p class="footer-contact-row"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><a href="mailto:{EMAIL}">{EMAIL}</a></p>
        <p class="footer-contact-row footer-contact-addr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg><span>{ADDRESS_HEAD}<span class="addr-keep">{ADDRESS_KEEP}</span></span></p>
        <a class="footer-pill" href="/contact.html">预约初步咨询 →</a>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© {BRAND}</span>
    <span class="footer-legal">
      <a href="/disclaimer.html">免责声明</a>
      <a href="/privacy.html">隐私政策</a>
      <a href="/personal-info.html">个人信息处理说明</a>
      {filing_html}
    </span>
  </div>
</footer>
'''


# 联系浮栏三枚图标：统一品牌绿圆底（#65D072，用户指定截图取色）+ 白色图形
_WA_GREEN = "#65D072"
_PHONE_D = ("M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 "
            "1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 "
            "3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 "
            "1.02l-2.2 2.2z")


def _disc(inner):
    """统一图标外框：20 单位直径的绿色圆盘，内部白色图形居中。"""
    return ('<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
            f'<circle cx="12" cy="12" r="10" fill="{_WA_GREEN}"/>{inner}</svg>')


ICON_PHONE = _disc(f'<g transform="translate(6,6) scale(0.5)"><path fill="#FFFFFF" d="{_PHONE_D}"/></g>')

# 微信：两个重叠对话气泡（Material forum）
ICON_WECHAT = _disc('<g transform="translate(6,6) scale(0.52)">'
                    '<path fill="#FFFFFF" d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1z"/>'
                    '<path fill="#FFFFFF" d="M17 12V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z"/>'
                    '</g>')

ICON_WHATSAPP = _disc(f'<g transform="translate(6,6) scale(0.5)"><path fill="#FFFFFF" d="{_PHONE_D}"/></g>')


def contact_rail():
    """全站固定联系浮栏：电话 / 微信 / WhatsApp（单一悬浮入口，替代原移动端预约按钮）。"""
    return f'''<aside class="contact-rail" aria-label="快速联系方式">
  <a href="tel:+8615986707285" class="contact-rail-item">
    {ICON_PHONE}<span>电话咨询</span>
  </a>
  <a href="/contact.html#qr" class="contact-rail-item">
    {ICON_WECHAT}<span>添加微信</span>
  </a>
  <a href="{WHATSAPP}" class="contact-rail-item" target="_blank" rel="noopener">
    {ICON_WHATSAPP}<span>WhatsApp</span>
  </a>
</aside>
'''


def breadcrumb(items):
    """面包屑：items 为 [(label, href|None)]，最后一项无链接。"""
    parts = []
    for i, (label, href) in enumerate(items):
        if href:
            parts.append(f'<a href="{href}">{label}</a>')
        else:
            parts.append(f'<span aria-current="page">{label}</span>')
        if i < len(items) - 1:
            parts.append('<span aria-hidden="true">/</span>')
    return '<nav class="breadcrumb container" aria-label="面包屑">' + "".join(parts) + '</nav>\n'


def page(title, description, canonical_path, active_key, body,
         keywords="", jsonld="", with_fab=True, extra_head="", ld_nodes=None, crumbs=None):
    """组装完整 HTML 页面。

    ld_nodes：结构化数据节点列表（由 org_node/article_node 等构造），自动组装为 @graph。
    crumbs：[(name, href|None)]，与页面可见面包屑同一份数据，自动补 BreadcrumbList。
    """
    fab_html = contact_rail() if with_fab else ""
    body_class = "has-rail" if with_fab else ""
    nodes = list(ld_nodes or [])
    if crumbs:
        nodes.append(breadcrumb_node(crumbs, canonical_path))
    if nodes:
        jsonld = graph(*nodes)
    ld = f'<script type="application/ld+json">\n{jsonld}\n</script>\n' if jsonld else ""
    return f'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
{meta(title, description, canonical_path, keywords)}{extra_head}{ld}</head>
<body class="{body_class}">
{header(active_key)}
<main id="main">
{body}</main>
{footer()}
{fab_html}<script src="/assets/js/main.js"></script>
{ANALYTICS_SNIPPET}
</body>
</html>
'''

# ---------- PDF 下载开关 ----------
# 只有把文件名（不含 .pdf）写进 _build/pdf_ready.txt，对应页面才渲染下载按钮；
# 未列入的页面不出现按钮，避免把占位空壳文件发给访客。
import os as _os

_PDF_READY_FILE = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "pdf_ready.txt")


def pdf_ready(pdf_path):
    """pdf_path 为站内路径，如 /public/downloads/articles/child-custody.pdf"""
    slug = _os.path.basename(pdf_path).replace(".pdf", "")
    try:
        with open(_PDF_READY_FILE, encoding="utf-8") as f:
            names = {ln.strip() for ln in f if ln.strip() and not ln.strip().startswith("#")}
    except FileNotFoundError:
        names = set()
    return slug in names


def pdf_button(pdf_path, label="下载 PDF", cls="btn btn-secondary"):
    if not pdf_ready(pdf_path):
        return ""
    size_txt = ""
    local = _os.path.join(_os.path.dirname(_PDF_READY_FILE), "..", pdf_path.lstrip("/"))
    if _os.path.isfile(local):
        mb = _os.path.getsize(local) / 1048576
        size_txt = f"（{mb:.1f} MB）" if mb >= 0.1 else f"（{int(mb * 1024)} KB）"
    return f'<p><a class="{cls}" href="{pdf_path}" download>{label}{size_txt}</a></p>'
