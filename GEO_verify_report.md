# GEO 验收报告（P0 第一批）

- 站点：https://www.familybondlaw.com
- 生成时间：2026-12-25 20:03
- 执行方式：`cd _build && python3 gen_home.py && python3 gen_practice.py && python3 gen_pages.py && python3 gen_articles.py && python3 gen_resources.py && python3 gen_qa.py && python3 gen_guides.py && python3 gen_local.py && python3 gen_research.py && python3 gen_static.py && python3 verify.py`
- 依据：《familybondlaw.com GEO 设计与改造手册 V1.0》5.1–5.3、5.7、5.10

## 一、原 18 项交付验收

| 项 | 检查 | 结果 | 说明 |
|---|---|---|---|
| 1 | 域名与跳转 | 通过 | CNAME=www.familybondlaw.com；裸域301由Cloudflare/GitHub配置，非静态文件 |
| 2 | 规范地址 | 通过 | 异常=[] |
| 3 | 页面元信息 | 通过 | 空title=[]; 重复title={}; 重复desc=[] |
| 4 | 标题层级/标签配平 | 通过 | H1异常=[]; 标签=[] |
| 5 | 视觉基调 | 通过 | 缺色=[]; 额外色=set() |
| 6 | 组件一致性 | 通过 | 异常=[] |
| 7 | 移动端适配 | 通过 | 含768媒体查询+表格转纵向卡片 |
| 8 | 悬浮入口 | 通过 | 全站唯一联系浮栏（电话/微信/WhatsApp），固定定位 |
| 9 | 交互限制 | 通过 | 命中禁用词=[] |
| 10 | 图片规范 | **失败** | 非webp=['public/images/og-image.jpg']; 缺alt=[] |
| 11 | 字体规范 | 通过 | 标题宋体/正文黑体，含系统回退 |
| 12 | 人员边界 | 通过 | 关于页无工程背景，团队页有李良飞工程背景 |
| 13 | 资料库位置 | 通过 | 不在首页/主导航，仅在文章列表底部入口 |
| 14 | 免责声明 | 通过 | 缺失页=[] |
| 15 | 表单 | 通过 | 金数据表单嵌入+优先电话提示+无自建后端 |
| 16 | 静态文件 | 通过 | CNAME/robots/sitemap 齐备 |
| 17 | 站内链接 | 通过 | 死链=[] |
| 18 | PDF下载 | 通过 | 页面引用PDF=4，缺失或过小=无 |

**通过 17/18 项。**

## 二、GEO 专项检查（本轮新增）

| 项 | 检查 | 结果 | 说明 |
|---|---|---|---|
| 19 | JSON-LD 可解析且类型合规 | 通过 | 异常=[] |
| 20 | 实体 @id 无重复定义 | **失败** | 重复=[('https://www.familybondlaw.com/#kangxuesong', 2), ('https://www.familybondlaw.com/#org', 2)] |
| 21 | 实体覆盖（机构/站点/个人/四业务分支） | 通过 | 数量={'Person': 2, 'BreadcrumbList': 112, 'Article': 36, 'FAQPage': 67, 'Book': 1, 'WebPage': 1, 'Organization': 2, 'WebSite': 1, 'LegalService': 5}；缺=[] |
| 22 | Article 字段齐全且日期可见 | 通过 | 文章数=36；异常=[] |
| 23 | FAQ 问答与正文逐字一致 | 通过 | 问答=118；异常=[] |
| 24 | 文章页出链≥3 | 通过 | 不足=[] |
| 25 | 支柱页文章入链≥2 | 通过 | 入链统计={'practice/family-law.html': 41, 'practice/inheritance.html': 41, 'practice/wealth-succession.html': 41, 'practice/cross-border.html': 41} |
| 26 | 裸域链接为0 | 通过 | 命中=[] |
| 27 | 实体表述一致 | 通过 | 变体=[] |
| 28 | 无评分/评价/奖项/价格字段 | 通过 | 命中=[] |

**通过 9/10 项。**

## 三、待办项（不计失败，由后续批次关闭）

| 项目 | 数量 | 关闭批次 |
|---|---|---|
| title 超过 30 字 | 27 页 | G06 单页单主题与元信息 |
| description 不在 80–140 字 | 56 页 | G06 |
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
