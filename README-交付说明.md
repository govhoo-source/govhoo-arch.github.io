# familybondlaw.com 静态站 · 交付说明

依据《familybondlaw.com 网站设计开发手册 V1.0》开发，原生 HTML + CSS + 少量 JS，无前端框架，可直接部署至 GitHub Pages。

## 一、部署方式
1. 将本目录（`familybondlaw-hb/`）内**全部文件**上传至 GitHub Pages 仓库根目录（保持目录层级）。
2. 主域名 `www.familybondlaw.com`：仓库已含 `CNAME`（内容固定 `www.familybondlaw.com`），在仓库 Settings → Pages 绑定该域名。
3. 裸域 `familybondlaw.com` 的 301 跳转在 Cloudflare / 域名商 DNS 侧配置（静态仓库无法设置 301，此项须在托管侧完成）。
4. 全站 HTTPS；Cloudflare 如开启缓存，发布后执行 Purge Everything。

## 二、目录结构（手册 3.3）
```
index.html  about.html  team.html  contact.html  404.html
CNAME  robots.txt  sitemap.xml
privacy.html  disclaimer.html  personal-info.html   ← 页脚法律页，避免死链
practice/    index.html + family-law / inheritance / wealth-succession / cross-border .html
articles/    index.html
  cross-border/  index.html + 6 篇文章
  succession/    index.html + 3 篇文章
  rules/         index.html + 4 篇文章
  legal-method/  index.html + 2 篇文章
  resources/     index.html + civil-code-3d / insurance-law-3d / family-50qa / company-law-3d .html
assets/      css/style.css   js/main.js
public/      images/（lawyer-portrait.webp / lawyer-avatar.webp）
             downloads/articles/（15 份占位 PDF）
             downloads/handbook/（4 份占位 PDF）
_build/      生成脚本与验收脚本（部署时可保留，不影响站点）
```

## 三、页面统计
- HTML 页面：38 个（首页 1 + 关于/团队/联系/404 4 + 页脚法律页 3 + 专业领域 5 + 文章列表/归档 5 + 文章详情 15 + 资料库 5）
- 每页独立 title 与 meta description，canonical 均为 `https://www.familybondlaw.com` 绝对地址
- sitemap.xml：37 条 URL，全部绝对地址，无裸域
- 图片：WebP，单张 ≤ 300KB，均含 alt；人像为浅色背景职业照
- PDF：19 份占位文件，页脚均含统一声明（上线前替换为完整讲义/文章）

## 四、联系信息补全情况（依据登载信息表 + 历史记录，2026-12-12）
已补全（全站一致）：
| 项目 | 值 | 来源 |
|---|---|---|
| 邮箱 | kangxuesong@wintell.cn | 康雪崧_官网登载信息表.xlsx |
| 公开办公电话 | +86 755 2360 5996 | 登载信息表 |
| 咨询电话/WhatsApp | 159 8670 7285（wa.me/8615986707285） | 历史记录 |
| 办公城市 | 深圳 | 登载信息表 |
| 办公地址 | 广东省深圳市福田区中心四路嘉里建设广场2座2001 | 历史记录 |
| 专业任职（3项） | 广东省律协信托与财富管理专委会委员、深圳市律协家族财富管理专委会委员、龙华区/宝安区法院特邀调解员 | 登载信息表（作为正式登记材料，已核实上线） |
| 著作 | 《婚姻继承纠纷典型案例与法律指引》 | 登载信息表 |
| 隐私政策/个人信息处理说明 | 标准合规正文 | 通用模板 |

备案号说明：本站托管于 GitHub Pages（境外）+ Cloudflare，客观上无法办理大陆 ICP 备案，已取消页脚备案号显示（不留"待填"占位）。若将来迁入境内服务器并完成备案，在 `_build/common.py` 的 `FILING_NO` 常量填入备案号即自动在页脚显示。

仍待核实填写：
| 位置 | 占位内容 |
|---|---|
| 19 份 PDF | 替换为完整讲义/文章内容 |
| 15 篇文章发布时间 | 现为示例日期，按实际发布日调整 |

## 五、技术/内容边界（已落实）
- 预约表单：仅前端界面，`onsubmit` 禁用提交，含"请优先电话联系""暂不支持线上接收"提示，无后端。
- 人员区分：关于康雪崧页无任何工程背景；土木工程/一级建造师/投资（咨询）工程师仅出现在团队页李良飞介绍。
- 首页无讲义/问答集/参考资料库入口；资料库仅从文章列表底部进入，不进主导航。
- 全局复用文本（咨询提示、免责声明、按钮文案）按 4.4 原文录入。

## 六、验收结果
按手册第 8 章 18 项逐条自检：**18/18 全部通过**；第 9 章 7 条红线：**全部未触碰**。
本地 `http.server` 实测首页、频道页、文章页、404、静态文件、PDF 均返回 200，站内无死链。

## 七、重新生成（如需改动）
```
cd _build
python3 gen_home.py && python3 gen_practice.py && python3 gen_pages.py \
  && python3 gen_articles.py && python3 gen_resources.py && python3 gen_static.py
python3 verify.py     # 复跑 18 项验收
```
文案主要集中于各 `gen_*.py`；公共组件（导航/页脚/meta）在 `common.py`；文章数据在 `articles_data.py`。改后需重跑全部生成脚本再验收。
