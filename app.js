/* =========================================================
   familybondlaw.com — 康雪崧律师团队 · 跨境家事与财富传承
   三语言切换 (zh 简体默认 / tw 香港繁体 / en English)
   + 服务目录渲染 + WhatsApp
   ========================================================= */

/* ---------- 通用 UI 文案翻译 ---------- */
const I18N = {
  zh: {
    pageTitle: "跨境婚姻家事与财富传承 | 康雪崧律师团队 · 功承瀛泰深圳",
    brandName: "康雪崧律师团队<b> · 功承瀛泰</b>",
    brandSub: "跨境家事与财富传承 · 中国 · 深圳",
    navServices: "服务清单", navAbout: "关于我们", navFees: "收费模式", navContact: "联系我们",
    heroEyebrow: "跨境家事 · 中国法律服务清单",
    heroTitle1: "跨境婚姻家事", heroTitle2: "与财富传承法律服务",
    heroSub: "从跨境离婚、涉港婚姻财产、子女抚养，到跨境继承、遗嘱与家族财富传承——康雪崧律师团队依托功承瀛泰全国网络与深港联动，为中境外家庭提供全链条、中英粤三语的在地法律支持。",
    heroEn: "Kang Xuesong Team · Wintell & Co (Shenzhen) — trusted counsel for cross-border family matters.",
    btnCatalogue: "浏览服务清单",
    heroCardTag: "为什么选择我们",
    why1: "中英粤三语服务，跨境沟通零障碍",
    why2: "深圳本部毗邻香港，深港两地联动",
    why3: "婚姻家事与财富传承全链条服务",
    why4: "联合税务、公证与信托专业机构协同",
    why5: "固定收费 · 书面方案 · 节点同步",
    why6: "功承瀛泰全国 18 家办公室协同支持",
    tr1s: "", tr1: "年起执业",
    tr2s: "项", tr2: "服务细项 · 签约前书面报价",
    tr3n: "3", tr3: "工作语言（中文 / 英文 / 粤语）",
    tr4: "深圳本部 · 联动香港",
    cataEyebrow: "服务目录", cataTitle: "八大板块 · 覆盖家事全流程", cataSub: "每一项服务均可在签约前获得书面报价；涉港涉外文件可提供中英文版本。点击上方板块快速跳转。",
    abEyebrow: "关于我们", abTitle: "关于我们",
    abFirmH: "关于律所 — 上海功承瀛泰律师事务所",
    abFirmP1: "功承瀛泰（Wintell & Co）是一家全国性综合律师事务所，由上海瀛泰与吉林功承于 2023 年合并设立，总部位于上海，拥有近 500 名专业人员，在全国设有 18 家办公室，并与英国夏礼文律师事务所（HFW）及新加坡律师事务所建立联营合作，可为客户提供跨法域一体化法律服务。",
    abFirmP2: "律所长期深耕海事海商、跨境商事争议解决与国际仲裁、金融保险、知识产权及公司商事领域，代理案例多次入选《最高人民法院公报》及最高人民法院涉“一带一路”建设典型案例，连续多年获钱伯斯（Chambers）、The Legal 500、《亚洲法律杂志》（ALB）、《商法》（CBLJ）等国际权威评级推荐，并获评“全国优秀律师事务所”。",
    abFirmP3: "上海功承瀛泰（深圳）律师事务所于 2023 年设立，地处粤港澳大湾区核心城市深圳，毗邻香港，深港两地联动，可为跨境家事客户提供近距离、高响应的在地法律支持。",
    abTeamH: "团队特色",
    tFeat1: "中英粤三语服务，跨境沟通零障碍",
    tFeat2: "深圳本部毗邻香港，深港两地联动",
    tFeat3: "婚姻家事与财富传承全链条服务",
    tFeat4: "联合税务、公证与信托专业机构协同",
    tFeat5: "标准化方案 · 透明报价 · 固定费用",
    kName: "康雪崧 律师", kRole: "功承瀛泰（深圳）律师事务所合伙人 · 团队负责人",
    kEdu1: "中山大学", kEdu1b: "法学本科",
    kEdu2: "香港大学", kEdu2b: "金融与投资管理研究生",
    kBio1: "康雪崧律师，2014 年起执业，中山大学法学本科、香港大学金融与投资管理研究生，具有中国内地与香港跨境法律服务的复合背景，深耕婚姻家事与财富传承及涉港涉外法律业务，长期为境内外家庭及个人客户提供中、英、粤三语法律服务。",
    kBio2: "其服务产品曾获深圳市律师协会创新大赛二等奖（2023）与三等奖（2026）。婚姻家事与财富传承法律服务由其团队牵头，并联合全所公司商事、金融保险等专业团队协同交付。",
    kBadge1: "Chambers / Legal 500 推荐律所", kBadge2: "执业证号 14403201411015550",
    feeEyebrow: "收费模式", feeTitle: "服务收费模式",
    feeSub: "所有报价均为含税价；差旅、公证认证、翻译及第三方机构费用实报实销。",
    fee1T: "固定费用", fee1D: "标准化服务产品，签约前提供书面报价，价格清晰透明，无隐藏费用。",
    fee2T: "计时收费", fee2D: "适用于争议解决与跨境专项服务等个案化服务，按实际投入计费。",
    fee3T: "年度家事顾问", fee3D: "打包年度家事法律顾问服务：日常咨询、文件审查与优先响应，享受专属费率。",
    faqEyebrow: "常见问题", faqTitle: "常见问题",
    faqSub: "跨境家事中最常被问到的几个问题。如需其他说明，欢迎通过 WhatsApp 直接联系我们。",
    faqQ1: "跨境离婚应该在哪里起诉？管辖如何确定？",
    faqA1: "一般而言，被告在中国内地有住所或经常居住地的，内地法院有管辖权；双方均为境外身份或财产主要在境外的，也可考虑在婚姻缔结地或财产所在地法院处理。管辖选择直接影响适用法律、财产范围与执行效果，建议在起诉前先做一次管辖与财产布局评估，再确定路径。",
    faqQ2: "中国内地的离婚判决能在香港承认和执行吗？",
    faqA2: "可以。依据两地之间的司法协助安排，符合条件的内地离婚判决可在香港申请承认，涉及财产分割与抚养安排的部分按相应程序处理；香港判决在内地亦可通过认可和执行程序处理。两地程序要求不同，文书与证据需按对方法院的要求准备。",
    faqQ3: "涉及境外财产的遗嘱怎么立才稳妥？",
    faqA3: "建议区分财产所在地分别安排：内地财产可用自书、代书、公证或打印遗嘱并严格满足形式要件；境外财产（如香港、海外的房产与金融账户）通常需按当地法律另行订立遗嘱或通过当地工具安排，并注意两地文件之间的衔接与公证认证。立好后定期检视更新，避免与婚姻、身份状态变化冲突。",
    faqQ4: "抚养费和探望权可以怎么安排？一方在境外怎么办？",
    faqA4: "抚养费金额、支付方式与探望安排（含跨境探望的时间、地点、方式与费用承担）都可以在协议中明确；诉讼中法院也会按子女利益最大化原则处理。一方移居境外时，建议提前约定协助义务与违约救济，并在需要时通过两地司法协助程序主张权利。",
    faqQ5: "你们的收费方式是怎样的？",
    faqA5: "三种模式：标准化产品（协议起草、文件审查、公证认证代办等）采用固定收费，委托前提供书面报价；诉讼与跨境争议案件按程序阶段或实际投入计费；另有年度家事顾问套餐。所有报价均为含税价；差旅、公证认证、翻译及其他第三方费用实报实销。",
    ctaTitle: "为您的家庭与传承保驾护航", ctaSub: "告诉我们您的情况与诉求（所有咨询严格保密），我们将在 1 个工作日内回复。欢迎通过微信、WhatsApp 或邮件直接联系康雪崧律师团队。",
    btnEmail: "发送邮件",
    footBrand: "康雪崧律师团队<b> · 功承瀛泰</b>",
    footDesc: "上海功承瀛泰（深圳）律师事务所。为境内外家庭提供跨境婚姻家事与财富传承全流程法律服务。本网站所有内容仅供一般信息参考，不构成法律意见。",
    footNav: "网站导航", footContact: "联系方式",
    footCopy: "康雪崧律师团队 · 上海功承瀛泰（深圳）律师事务所",
    footDisclaimer: "本网站及其内容仅供服务介绍之用，不构成法律意见；具体权利义务以双方签署的委托合同为准。",
    wechatTitle: "扫码添加微信 · 联系康雪崧律师", wechatNote: "添加时请备注「家事」，以便更快为您提供协助", wechatFoot: "微信：扫码添加（见上方二维码，请备注「家事」）",
  },
  tw: {
    pageTitle: "跨境婚姻家事與財富傳承 | 康雪崧律師團隊 · 功承瀛泰深圳",
    brandName: "康雪崧律師團隊<b> · 功承瀛泰</b>",
    brandSub: "跨境家事與財富傳承 · 中國 · 深圳",
    navServices: "服務清單", navAbout: "關於我們", navFees: "收費模式", navContact: "聯絡我們",
    heroEyebrow: "跨境家事 · 中國法律服務清單",
    heroTitle1: "跨境婚姻家事", heroTitle2: "與財富傳承法律服務",
    heroSub: "從跨境離婚、涉港婚姻財產、子女撫養，到跨境繼承、遺囑與家族財富傳承——康雪崧律師團隊依託功承瀛泰全國網絡與深港聯動，為中境外家庭提供全鏈條、中英粵三語的在地法律支援。",
    heroEn: "Kang Xuesong Team · Wintell & Co (Shenzhen) — trusted counsel for cross-border family matters.",
    btnCatalogue: "瀏覽服務清單",
    heroCardTag: "為什麼選擇我們",
    why1: "中英粵三語服務，跨境溝通零障礙",
    why2: "深圳本部毗鄰香港，深港兩地聯動",
    why3: "婚姻家事與財富傳承全鏈條服務",
    why4: "聯合稅務、公證與信託專業機構協同",
    why5: "固定收費 · 書面方案 · 節點同步",
    why6: "功承瀛泰全國 18 家辦公室協同支援",
    tr1s: "", tr1: "年起執業",
    tr2s: "項", tr2: "服務細項 · 簽約前書面報價",
    tr3n: "3", tr3: "工作語言（中文 / 英文 / 粵語）",
    tr4: "深圳本部 · 聯動香港",
    cataEyebrow: "服務目錄", cataTitle: "八大板塊 · 覆蓋家事全流程", cataSub: "每一項服務均可在簽約前獲得書面報價；涉港涉外文件可提供中英文版本。點擊上方板塊快速跳轉。",
    abEyebrow: "關於我們", abTitle: "關於我們",
    abFirmH: "關於律所 — 上海功承瀛泰律師事務所",
    abFirmP1: "功承瀛泰（Wintell & Co）是一家全國性綜合律師事務所，由上海瀛泰與吉林功承於 2023 年合併設立，總部位於上海，擁有近 500 名專業人員，在全國設有 18 家辦公室，並與英國夏禮文律師事務所（HFW）及新加坡律師事務所建立聯營合作，可為客戶提供跨法域一體化法律服務。",
    abFirmP2: "律所長期深耕海事海商、跨境商事爭議解決與國際仲裁、金融保險、知識產權及公司商事領域，代理案例多次入選《最高人民法院公報》及最高人民法院涉「一帶一路」建設典型案例，連續多年獲錢伯斯（Chambers）、The Legal 500、《亞洲法律雜誌》（ALB）、《商法》（CBLJ）等國際權威評級推薦，並獲評「全國優秀律師事務所」。",
    abFirmP3: "上海功承瀛泰（深圳）律師事務所於 2023 年設立，地處粵港澳大灣區核心城市深圳，毗鄰香港，深港兩地聯動，可為跨境家事客戶提供近距離、高響應的在地法律支援。",
    abTeamH: "團隊特色",
    tFeat1: "中英粵三語服務，跨境溝通零障礙",
    tFeat2: "深圳本部毗鄰香港，深港兩地聯動",
    tFeat3: "婚姻家事與財富傳承全鏈條服務",
    tFeat4: "聯合稅務、公證與信託專業機構協同",
    tFeat5: "標準化方案 · 透明報價 · 固定收費",
    kName: "康雪崧 律師", kRole: "功承瀛泰（深圳）律師事務所合夥人 · 團隊負責人",
    kEdu1: "中山大學", kEdu1b: "法學本科",
    kEdu2: "香港大學", kEdu2b: "金融與投資管理研究生",
    kBio1: "康雪崧律師，2014 年起執業，中山大學法學本科、香港大學金融與投資管理研究生，具有中國內地與香港跨境法律服務的複合背景，深耕婚姻家事與財富傳承及涉港涉外法律業務，長期為境內外家庭及個人客戶提供中、英、粵三語法律服務。",
    kBio2: "其服務產品曾獲深圳市律師協會創新大賽二等獎（2023）與三等獎（2026）。婚姻家事與財富傳承法律服務由其團隊牽頭，並聯合全所公司商事、金融保險等專業團隊協同交付。",
    kBadge1: "Chambers / Legal 500 推薦律所", kBadge2: "執業證號 14403201411015550",
    feeEyebrow: "收費模式", feeTitle: "服務收費模式",
    feeSub: "所有報價均為含稅價；差旅、公證認證、翻譯及第三方機構費用實報實銷。",
    fee1T: "固定費用", fee1D: "標準化服務產品，簽約前提供書面報價，價格清晰透明，無隱藏費用。",
    fee2T: "計時收費", fee2D: "適用於爭議解決與跨境專項服務等個案化服務，按實際投入計費。",
    fee3T: "年度家事顧問", fee3D: "打包年度家事法律顧問服務：日常諮詢、文件審查與優先響應，享受專屬費率。",
    faqEyebrow: "常見問題", faqTitle: "常見問題",
    faqSub: "跨境家事中最常被問到的幾個問題。如需其他說明，歡迎透過 WhatsApp 直接聯絡我們。",
    faqQ1: "跨境離婚應該在哪裡起訴？管轄如何確定？",
    faqA1: "一般而言，被告在中國內地有住所或經常居住地的，內地法院有管轄權；雙方均為境外身份或財產主要在境外的，也可考慮在婚姻締結地或財產所在地法院處理。管轄選擇直接影響適用法律、財產範圍與執行效果，建議在起訴前先做一次管轄與財產佈局評估，再確定路徑。",
    faqQ2: "中國內地的離婚判決能在香港承認和執行嗎？",
    faqA2: "可以。依據兩地之間的司法協助安排，符合條件的內地離婚判決可在香港申請承認，涉及財產分割與撫養安排的部分按相應程序處理；香港判決在內地亦可透過認可和執行程序處理。兩地程序要求不同，文書與證據需按對方法院的要求準備。",
    faqQ3: "涉及境外財產的遺囑怎麼立才穩妥？",
    faqA3: "建議區分財產所在地分別安排：內地財產可用自書、代書、公證或打印遺囑並嚴格滿足形式要件；境外財產（如香港、海外的房產與金融帳戶）通常需按當地法律另行訂立遺囑或透過當地工具安排，並注意兩地文件之間的銜接與公證認證。立好後定期檢視更新，避免與婚姻、身分狀態變化衝突。",
    faqQ4: "撫養費和探視權可以怎麼安排？一方在境外怎麼辦？",
    faqA4: "撫養費金額、支付方式與探視安排（含跨境探視的時間、地點、方式與費用承擔）都可以在協議中明確；訴訟中法院也會按子女利益最大化原則處理。一方移居境外時，建議提前約定協助義務與違約救濟，並在需要時透過兩地司法協助程序主張權利。",
    faqQ5: "你們的收費方式是怎樣的？",
    faqA5: "三種模式：標準化產品（協議起草、文件審查、公證認證代辦等）採用固定收費，委託前提供書面報價；訴訟與跨境爭議案件按程序階段或實際投入計費；另有年度家事顧問套餐。所有報價均為含稅價；差旅、公證認證、翻譯及其他第三方費用實報實銷。",
    ctaTitle: "為您的家庭與傳承保駕護航", ctaSub: "告訴我們您的情況與訴求（所有諮詢嚴格保密），我們將在 1 個工作日內回覆。歡迎透過微信、WhatsApp 或電郵直接聯絡康雪崧律師團隊。",
    btnEmail: "發送電郵",
    footBrand: "康雪崧律師團隊<b> · 功承瀛泰</b>",
    footDesc: "上海功承瀛泰（深圳）律師事務所。為境內外家庭提供跨境婚姻家事與財富傳承全流程法律服務。本網站所有內容僅供一般資訊參考，不構成法律意見。",
    footNav: "網站導航", footContact: "聯絡方式",
    footCopy: "康雪崧律師團隊 · 上海功承瀛泰（深圳）律師事務所",
    footDisclaimer: "本網站及其內容僅供服務介紹之用，不構成法律意見；具體權利義務以雙方簽署的委託合同為準。",
    wechatTitle: "掃碼添加微信 · 聯繫康雪崧律師", wechatNote: "添加時請備註「家事」，以便更快為您提供協助", wechatFoot: "微信：掃碼添加（見上方二維碼，請備註「家事」）",
  },
  en: {
    pageTitle: "Cross-Border Family Law & Wealth Succession | Kang Xuesong Team · Wintell & Co Shenzhen",
    brandName: "Kang Xuesong Team<b> · Wintell &amp; Co</b>",
    brandSub: "Cross-Border Family Law & Succession · Shenzhen, China",
    navServices: "Services", navAbout: "About Us", navFees: "Fee Models", navContact: "Contact",
    heroEyebrow: "Cross-Border Family Law · Service Catalogue",
    heroTitle1: "Cross-Border Family Law", heroTitle2: "& Wealth Succession Services",
    heroSub: "From cross-border divorce and Hong Kong-related marital property to child custody, cross-border succession, wills and family wealth succession — the Kang Xuesong Team, backed by Wintell & Co's national network and a Shenzhen–Hong Kong link, provides full-chain legal support in Chinese, English and Cantonese for families on both sides of the border.",
    heroEn: "康雪崧律师团队 · 上海功承瀛泰（深圳）律师事务所",
    btnCatalogue: "Browse Services",
    heroCardTag: "Why us",
    why1: "Counsel in Chinese, English & Cantonese",
    why2: "Shenzhen HQ next to Hong Kong — two-city coordination",
    why3: "Full-chain family law & wealth succession services",
    why4: "Coordinated with tax, notarial and trust professionals",
    why5: "Fixed fees · written plans · milestone updates",
    why6: "Support from 18 Wintell & Co offices nationwide",
    tr1s: "", tr1: "Admitted to practise since",
    tr2s: "", tr2: "Service items · written quote before engagement",
    tr3n: "3", tr3: "Working languages (CN / EN / Cantonese)",
    tr4: "Shenzhen HQ · Hong Kong link",
    cataEyebrow: "Service Catalogue", cataTitle: "Eight Sections Covering the Full Family Journey", cataSub: "Written quotes are available before engagement for every service; HK-related and foreign-related documents can be provided in both Chinese and English. Use the chips above to jump to a section.",
    abEyebrow: "About Us", abTitle: "About Us",
    abFirmH: "The Firm — Wintell & Co",
    abFirmP1: "Wintell & Co is a full-service national law firm headquartered in Shanghai, formed in 2023 through the merger of Wintell and Gongcheng. With nearly 500 professionals across 18 offices nationwide, and through its associations with HFW (UK) and a Singapore law firm, the firm provides integrated cross-border legal services.",
    abFirmP2: "The firm is well known for maritime law, cross-border commercial dispute resolution and international arbitration, finance and insurance, IP and corporate & commercial work. Its cases have been published in the Gazette of the Supreme People's Court and listed among the SPC's typical cases concerning the Belt & Road Initiative. It is consistently recommended by Chambers and Partners, The Legal 500, ALB and China Business Law Journal, and has been honoured as a 'National Excellent Law Firm'.",
    abFirmP3: "Wintell & Co (Shenzhen Office), established in 2023 in the Greater Bay Area next to Hong Kong, coordinates closely across Shenzhen and Hong Kong, offering cross-border family clients close-to-the-ground and responsive legal support.",
    abTeamH: "Team highlights",
    tFeat1: "CN / EN / Cantonese service — seamless cross-border communication",
    tFeat2: "Shenzhen HQ next to Hong Kong — two-city coordination",
    tFeat3: "Full-chain family law & wealth succession services",
    tFeat4: "Coordinated with tax, notarial and trust professionals",
    tFeat5: "Standardised plans · transparent quotes · fixed fees",
    kName: "Kang Xuesong", kRole: "Partner, Wintell & Co (Shenzhen Office) · Team Lead",
    kEdu1: "Sun Yat-sen University", kEdu1b: "LL.B., Law",
    kEdu2: "The University of Hong Kong", kEdu2b: "Postgraduate, Finance & Investment Management",
    kBio1: "Admitted to practise in 2014, Kang Xuesong holds an LL.B. from Sun Yat-sen University and a postgraduate degree in Finance & Investment Management from the University of Hong Kong. With a blended China-mainland/Hong Kong cross-border background, she focuses on marriage and family matters, wealth succession and Hong Kong-related cross-border work, serving families and individuals in Chinese, English and Cantonese.",
    kBio2: "Her service products won 2nd prize (2023) and 3rd prize (2026) in the Shenzhen Lawyers Association Innovation Competition. Family law and succession services under this catalogue are led by her team and delivered in collaboration with the firm's corporate, finance and insurance teams.",
    kBadge1: "Chambers / Legal 500 recommended firm", kBadge2: "PRC Licence No. 14403201411015550",
    feeEyebrow: "Fee Models", feeTitle: "Fee Models",
    feeSub: "All quotes are inclusive of tax; travel, notarisation/apostille, translation and third-party costs are reimbursed at cost.",
    fee1T: "Fixed Fee", fee1D: "Standardised products with a written quote before engagement — clear, transparent, no hidden costs.",
    fee2T: "Hourly Billing", fee2D: "For bespoke work such as dispute resolution and cross-border matters, billed on actual time spent.",
    fee3T: "Annual Family Retainer", fee3D: "A bundled annual family-law counsel package: routine consultations, document reviews and priority response at preferential rates.",
    faqEyebrow: "FAQ", faqTitle: "Frequently Asked Questions",
    faqSub: "Short answers to the questions families ask most in cross-border matters. For anything else, message us on WhatsApp.",
    faqQ1: "Where should I file for a cross-border divorce, and how is jurisdiction decided?",
    faqA1: "Generally, mainland Chinese courts have jurisdiction if the respondent has a domicile or habitual residence in mainland China; if both parties live overseas or the assets are mainly abroad, the place of marriage registration or the location of the assets may also be considered. The choice of forum directly affects the applicable law, the scope of divisible property and enforcement. We recommend a jurisdiction and asset-map assessment before filing.",
    faqQ2: "Can a mainland Chinese divorce judgment be recognised and enforced in Hong Kong?",
    faqA2: "Yes. Under the judicial-assistance arrangements between the two places, a qualifying mainland divorce judgment can be recognised in Hong Kong, with property division and custody arrangements dealt with under the relevant procedures; Hong Kong judgments can likewise be recognised and enforced in the mainland. The two systems have different procedural requirements, so documents and evidence must be prepared to the other court's standards.",
    faqQ3: "How should a will covering overseas assets be made?",
    faqA3: "We recommend arranging matters separately by the location of each asset: for mainland property, use a holographic, witnessed, notarised or printed will that strictly meets the statutory formalities; for overseas assets (such as Hong Kong or overseas real estate and financial accounts), a separate will or local arrangement under the local law is usually required, with attention to how the two sets of documents connect, including notarisation and apostille/legalisation. Review and update regularly so the will does not conflict with changes in marital or personal status.",
    faqQ4: "How can child support and visitation be arranged if one parent lives overseas?",
    faqA4: "The amount of child support, payment method and visitation arrangements (including the time, place, manner and costs of cross-border visitation) can all be fixed in an agreement; in litigation the courts apply the best-interests-of-the-child principle. When one parent moves overseas, we recommend agreeing in advance on duties to cooperate and remedies for breach, and enforcing rights through the two places' judicial-assistance procedures where necessary.",
    faqQ5: "How do your fees work?",
    faqA5: "Three models: fixed fees for standardised products (agreement drafting, document review, notarisation and apostille services), always with a written quote before engagement; litigation and cross-border disputes billed per procedural stage or on actual time; and an annual family-law retainer package. All quotes are inclusive of tax; travel, notarisation/apostille, translation and other third-party costs are reimbursed at cost.",
    ctaTitle: "Protect Your Family and Your Legacy", ctaSub: "Tell us about your situation and objectives (all consultations are strictly confidential) — we reply within one business day. Contact the Kang Xuesong Team via WeChat, WhatsApp or email.",
    btnEmail: "Email Us",
    footBrand: "Kang Xuesong Team<b> · Wintell &amp; Co</b>",
    footDesc: "Wintell & Co (Shenzhen Office). Full-process legal services in cross-border family law and wealth succession for families in and outside China. Content on this website is for general information only and does not constitute legal advice.",
    footNav: "Sitemap", footContact: "Contact",
    footCopy: "Kang Xuesong Team · Wintell & Co (Shenzhen Office)",
    footDisclaimer: "This website and its content are for service introduction only and do not constitute legal advice; rights and obligations are governed by the engagement agreement signed by the parties.",
    wechatTitle: "Scan to add WeChat · Contact Kang Xuesong", wechatNote: "Please mention 'Family Law' when adding, so we can assist you faster", wechatFoot: "WeChat: scan the QR code above (please mention 'Family Law')",
  }
};

/* ---------- 收费类型标签 ---------- */
const FEES_LABEL = {
  zh: { fixed: "固定费用", time: "计时", mix: "固定+计时", semi: "计时/半风险", stage: "阶段报价", quote: "按案报价", retainer: "年度固定" },
  tw: { fixed: "固定費用", time: "計時", mix: "固定+計時", semi: "計時/半風險", stage: "階段報價", quote: "按案報價", retainer: "年度固定" },
  en: { fixed: "Fixed fee", time: "Hourly", mix: "Fixed + hourly", semi: "Hourly / semi-contingent", stage: "Quoted per stage", quote: "Case-by-case", retainer: "Annual retainer" }
};

/* ---------- 服务目录数据（跨境家事八大板块 · 27 项） ---------- */
const CATALOGUE = [
  {
    id: "div", noZh: "一", noEn: "01",
    title: { zh: "跨境离婚与分居", tw: "跨境離婚與分居", en: "Cross-Border Divorce & Separation" },
    sub: { zh: "CROSS-BORDER DIVORCE", tw: "跨境離婚", en: "CROSS-BORDER DIVORCE" },
    items: [
      { no: "1.1", name: { zh: "协议离婚与离婚协议起草", tw: "協議離婚與離婚協議起草", en: "Divorce Agreement Drafting" },
        scope: { zh: "财产分割、子女安排、债务承担等条款设计，全程协商辅导", tw: "財產分割、子女安排、債務承擔等條款設計，全程協商輔導", en: "Clause design for property division, children and debts, with full negotiation guidance" },
        del: { zh: "离婚协议（中英文）· 3–5 个工作日", tw: "離婚協議（中英文）· 3–5 個工作日", en: "Divorce agreement (CN/EN) · 3–5 working days" },
        fee: "fixed" },
      { no: "1.2", name: { zh: "离婚诉讼代理", tw: "離婚訴訟代理", en: "Divorce Litigation" },
        scope: { zh: "管辖分析、财产保全、一审二审与执行全程代理", tw: "管轄分析、財產保全、一審二審與執行全程代理", en: "Jurisdiction analysis, asset preservation, trial, appeal and enforcement" },
        del: { zh: "全程代理 · 按程序阶段报价", tw: "全程代理 · 按程序階段報價", en: "Full representation · quoted per stage" },
        fee: "stage" },
      { no: "1.3", name: { zh: "涉港澳台及涉外离婚程序", tw: "涉港澳台及涉外離婚程序", en: "HK/Macao/Taiwan & Foreign-Related Divorce" },
        scope: { zh: "境外结婚证件公证认证、域外送达、涉港澳台程序安排", tw: "境外結婚證件公證認證、域外送達、涉港澳台程序安排", en: "Notarisation/legalisation of foreign marriage certificates, service abroad, HK/Macao/Taiwan procedures" },
        del: { zh: "程序方案＋文书代办 · 按案报价", tw: "程序方案＋文書代辦 · 按案報價", en: "Procedural plan + document services · case-by-case" },
        fee: "time" },
      { no: "1.4", name: { zh: "分居协议与分居安排", tw: "分居協議與分居安排", en: "Separation Arrangements" },
        scope: { zh: "分居期间财产、抚养与债务安排的书面化", tw: "分居期間財產、撫養與債務安排的書面化", en: "Written arrangements for property, support and debts during separation" },
        del: { zh: "分居协议（中英文）· 3 个工作日", tw: "分居協議（中英文）· 3 個工作日", en: "Separation agreement (CN/EN) · 3 working days" },
        fee: "fixed" }
    ]
  },
  {
    id: "gba", noZh: "二", noEn: "02",
    title: { zh: "涉港涉澳婚姻财产", tw: "涉港涉澳婚姻財產", en: "HK/Macao Marital Property" },
    sub: { zh: "GBA MARITAL PROPERTY", tw: "大灣區婚姻財產", en: "GBA MARITAL PROPERTY" },
    items: [
      { no: "2.1", name: { zh: "跨境婚姻财产关系咨询", tw: "跨境婚姻財產關係諮詢", en: "Cross-Border Marital Property Advisory" },
        scope: { zh: "内地与香港婚姻财产制度差异、适用法律分析、财产布局梳理", tw: "內地與香港婚姻財產制度差異、適用法律分析、財產佈局梳理", en: "Mainland–Hong Kong differences, applicable law and asset mapping" },
        del: { zh: "书面法律意见 · 5–10 个工作日", tw: "書面法律意見 · 5–10 個工作日", en: "Written legal opinion · 5–10 working days" },
        fee: "time" },
      { no: "2.2", name: { zh: "婚姻财产协议（适用法律安排）", tw: "婚姻財產協議（適用法律安排）", en: "Marital Property Agreement" },
        scope: { zh: "内地婚内财产约定与境外财产安排的衔接设计", tw: "內地婚內財產約定與境外財產安排的銜接設計", en: "Mainland marital property covenants connected with overseas asset arrangements" },
        del: { zh: "协议文本＋条款说明 · 5 个工作日", tw: "協議文本＋條款說明 · 5 個工作日", en: "Agreement + clause memo · 5 working days" },
        fee: "fixed" },
      { no: "2.3", name: { zh: "两地判决承认与执行", tw: "兩地判決承認與執行", en: "Recognition & Enforcement Across Jurisdictions" },
        scope: { zh: "内地判决在港承认、香港判决在内地认可与执行的申请代理", tw: "內地判決在港承認、香港判決在內地認可與執行的申請代理", en: "Recognition of mainland judgments in HK and of HK judgments in the mainland" },
        del: { zh: "申请文件＋代理 · 按程序阶段报价", tw: "申請文件＋代理 · 按程序階段報價", en: "Applications + representation · quoted per stage" },
        fee: "stage" }
    ]
  },
  {
    id: "kids", noZh: "三", noEn: "03",
    title: { zh: "子女抚养与监护", tw: "子女撫養與監護", en: "Child Custody & Support" },
    sub: { zh: "CHILD CUSTODY", tw: "子女撫養", en: "CHILD CUSTODY" },
    items: [
      { no: "3.1", name: { zh: "抚养权争议代理", tw: "撫養權爭議代理", en: "Custody Disputes" },
        scope: { zh: "抚养权协商与诉讼，取证方案与子女利益最大化论证", tw: "撫養權協商與訴訟，取證方案與子女利益最大化論證", en: "Negotiation and litigation over custody, evidence plans and best-interests arguments" },
        del: { zh: "协商方案或诉讼代理 · 按案报价", tw: "協商方案或訴訟代理 · 按案報價", en: "Negotiation plan or representation · case-by-case" },
        fee: "semi" },
      { no: "3.2", name: { zh: "抚养费与探望安排", tw: "撫養費與探視安排", en: "Support & Visitation" },
        scope: { zh: "抚养费标准、支付保障、探望方式（含跨境探望）设计", tw: "撫養費標準、支付保障、探視方式（含跨境探視）設計", en: "Support levels, payment security and visitation design, including cross-border visitation" },
        del: { zh: "协议条款或诉讼主张 · 3–5 个工作日", tw: "協議條款或訴訟主張 · 3–5 個工作日", en: "Agreement clauses or claims · 3–5 working days" },
        fee: "fixed" },
      { no: "3.3", name: { zh: "非婚生子女权益", tw: "非婚生子女權益", en: "Rights of Children Born Out of Wedlock" },
        scope: { zh: "亲子关系确认、抚养费主张、继承权益保护", tw: "親子關係確認、撫養費主張、繼承權益保護", en: "Paternity confirmation, support claims and inheritance interests" },
        del: { zh: "法律意见＋代理 · 按案报价", tw: "法律意見＋代理 · 按案報價", en: "Opinion + representation · case-by-case" },
        fee: "time" }
    ]
  },
  {
    id: "prop", noZh: "四", noEn: "04",
    title: { zh: "财产分割与境外资产", tw: "財產分割與境外資產", en: "Property Division & Overseas Assets" },
    sub: { zh: "PROPERTY DIVISION", tw: "財產分割", en: "PROPERTY DIVISION" },
    items: [
      { no: "4.1", name: { zh: "房产分割方案", tw: "房產分割方案", en: "Real Property Division" },
        scope: { zh: "婚内房产、按揭房产、共有产权房屋的分割与折价方案", tw: "婚內房產、按揭房產、共有產權房屋的分割與折價方案", en: "Division and buy-out plans for marital, mortgaged and co-owned property" },
        del: { zh: "分割方案＋谈判/诉讼支持 · 按案报价", tw: "分割方案＋談判/訴訟支持 · 按案報價", en: "Division plan + negotiation/litigation support · case-by-case" },
        fee: "semi" },
      { no: "4.2", name: { zh: "股权与企业权益分割", tw: "股權與企業權益分割", en: "Equity & Business Interests" },
        scope: { zh: "公司股权、合伙权益、个体经营的估值与分割路径设计", tw: "公司股權、合夥權益、個體經營的估值與分割路徑設計", en: "Valuation and division paths for shares, partnership interests and sole businesses" },
        del: { zh: "方案意见＋代理 · 按程序阶段报价", tw: "方案意見＋代理 · 按程序階段報價", en: "Plan + representation · quoted per stage" },
        fee: "stage" },
      { no: "4.3", name: { zh: "隐匿转移财产调查与取证", tw: "隱匿轉移財產調查與取證", en: "Asset Tracing & Evidence" },
        scope: { zh: "银行账户、房产、股权转移线索排查与诉讼取证", tw: "銀行帳戶、房產、股權轉移線索排查與訴訟取證", en: "Tracing transfers of bank accounts, property and equity, with litigation evidence" },
        del: { zh: "财产线索报告＋取证方案 · 按案报价", tw: "財產線索報告＋取證方案 · 按案報價", en: "Asset-tracing report + evidence plan · case-by-case" },
        fee: "time" },
      { no: "4.4", name: { zh: "境外资产申报与分割", tw: "境外資產申報與分割", en: "Overseas Asset Disclosure & Division" },
        scope: { zh: "香港/境外银行账户、保险、信托权益的披露与分割衔接安排", tw: "香港/境外銀行帳戶、保險、信託權益的披露與分割銜接安排", en: "Disclosure and division of HK/overseas accounts, insurance and trust interests" },
        del: { zh: "书面意见＋两地律师协作 · 按案报价", tw: "書面意見＋兩地律師協作 · 按案報價", en: "Opinion + two-jurisdiction coordination · case-by-case" },
        fee: "time" }
    ]
  },
  {
    id: "agr", noZh: "五", noEn: "05",
    title: { zh: "婚前与婚内协议", tw: "婚前與婚內協議", en: "Prenuptial & Postnuptial Agreements" },
    sub: { zh: "MARITAL AGREEMENTS", tw: "婚姻協議", en: "MARITAL AGREEMENTS" },
    items: [
      { no: "5.1", name: { zh: "婚前协议起草", tw: "婚前協議起草", en: "Prenuptial Agreement Drafting" },
        scope: { zh: "财产范围界定、债务隔离、跨境资产条款设计", tw: "財產範圍界定、債務隔離、跨境資產條款設計", en: "Asset scoping, debt separation and cross-border asset clauses" },
        del: { zh: "协议（中英文）＋签署见证建议 · 5 个工作日", tw: "協議（中英文）＋簽署見證建議 · 5 個工作日", en: "Agreement (CN/EN) + attestation advice · 5 working days" },
        fee: "fixed" },
      { no: "5.2", name: { zh: "婚内协议与财产约定", tw: "婚內協議與財產約定", en: "Postnuptial Agreement" },
        scope: { zh: "婚内财产制变更、特定财产归属约定", tw: "婚內財產制變更、特定財產歸屬約定", en: "Changes to the marital property regime and ownership of specific assets" },
        del: { zh: "协议文本＋条款说明 · 3–5 个工作日", tw: "協議文本＋條款說明 · 3–5 個工作日", en: "Agreement + clause memo · 3–5 working days" },
        fee: "fixed" },
      { no: "5.3", name: { zh: "既有协议效力审查", tw: "既有協議效力審查", en: "Existing Agreement Review" },
        scope: { zh: "已签协议效力分析、漏洞修补与补充协议起草", tw: "已簽協議效力分析、漏洞修補與補充協議起草", en: "Validity analysis of signed agreements, gap-filling and supplementary drafting" },
        del: { zh: "审查意见＋补充文本 · 3 个工作日", tw: "審查意見＋補充文本 · 3 個工作日", en: "Review opinion + supplement · 3 working days" },
        fee: "fixed" }
    ]
  },
  {
    id: "inh", noZh: "六", noEn: "06",
    title: { zh: "跨境继承与遗嘱", tw: "跨境繼承與遺囑", en: "Cross-Border Succession & Wills" },
    sub: { zh: "SUCCESSION & WILLS", tw: "繼承與遺囑", en: "SUCCESSION & WILLS" },
    items: [
      { no: "6.1", name: { zh: "遗嘱订立与见证", tw: "遺囑訂立與見證", en: "Will Drafting & Attestation" },
        scope: { zh: "自书/代书/公证/打印遗嘱形式选择、跨境财产处分条款设计", tw: "自書/代書/公證/打印遺囑形式選擇、跨境財產處分條款設計", en: "Choice of will form and clauses disposing of cross-border assets" },
        del: { zh: "遗嘱文本＋见证/保管安排 · 3–5 个工作日", tw: "遺囑文本＋見證/保管安排 · 3–5 個工作日", en: "Will + attestation/custody arrangements · 3–5 working days" },
        fee: "fixed" },
      { no: "6.2", name: { zh: "继承诉讼与遗产管理人", tw: "繼承訴訟與遺產管理人", en: "Succession Litigation & Administrator" },
        scope: { zh: "法定继承纠纷、遗嘱效力争议、遗产管理人制度运用", tw: "法定繼承糾紛、遺囑效力爭議、遺產管理人制度運用", en: "Intestate disputes, will-validity challenges and the estate administrator regime" },
        del: { zh: "诉讼代理 · 按程序阶段报价", tw: "訴訟代理 · 按程序階段報價", en: "Representation · quoted per stage" },
        fee: "stage" },
      { no: "6.3", name: { zh: "跨境继承文件与公证认证", tw: "跨境繼承文件與公證認證", en: "Cross-Border Succession Documents" },
        scope: { zh: "继承权公证、境外遗产承办（香港 Probate 等）、海牙认证/领事认证代办", tw: "繼承權公證、境外遺產承辦（香港 Probate 等）、海牙認證/領事認證代辦", en: "Notarisation of succession rights, overseas grants (incl. HK probate), apostille/legalisation" },
        del: { zh: "全套文件代办 · 按案报价", tw: "全套文件代辦 · 按案報價", en: "Full document services · case-by-case" },
        fee: "fixed" },
      { no: "6.4", name: { zh: "非婚生子女与继承争议", tw: "非婚生子女與繼承爭議", en: "Inheritance Disputes" },
        scope: { zh: "非婚生子女继承权主张、遗赠扶养协议纠纷应对", tw: "非婚生子女繼承權主張、遺贈扶養協議糾紛應對", en: "Claims by children born out of wedlock and legacy-support agreement disputes" },
        del: { zh: "法律意见＋代理 · 按案报价", tw: "法律意見＋代理 · 按案報價", en: "Opinion + representation · case-by-case" },
        fee: "time" }
    ]
  },
  {
    id: "suc", noZh: "七", noEn: "07",
    title: { zh: "家族财富传承", tw: "家族財富傳承", en: "Wealth Succession Planning" },
    sub: { zh: "WEALTH SUCCESSION", tw: "財富傳承", en: "WEALTH SUCCESSION" },
    items: [
      { no: "7.1", name: { zh: "家庭传承方案设计", tw: "家庭傳承方案設計", en: "Family Succession Plan" },
        scope: { zh: "房产、股权、金融资产的代际传递路径设计（赠与、遗嘱、协议组合）", tw: "房產、股權、金融資產的代際傳遞路徑設計（贈與、遺囑、協議組合）", en: "Intergenerational transfer paths for property, equity and financial assets" },
        del: { zh: "传承方案书 · 10–15 个工作日", tw: "傳承方案書 · 10–15 個工作日", en: "Succession plan · 10–15 working days" },
        fee: "fixed" },
      { no: "7.2", name: { zh: "保险金信托与家族信托对接", tw: "保險金信託與家族信託對接", en: "Insurance & Family Trust" },
        scope: { zh: "保险金信托、家族信托的委托人权益与法律文件审核", tw: "保險金信託、家族信託的委託人權益與法律文件審核", en: "Settlor interests and legal documents for insurance trusts and family trusts" },
        del: { zh: "法律文件审查＋落地协同 · 按案报价", tw: "法律文件審查＋落地協同 · 按案報價", en: "Document review + implementation · case-by-case" },
        fee: "mix" },
      { no: "7.3", name: { zh: "隔代传承与监护安排", tw: "隔代傳承與監護安排", en: "Intergenerational & Guardianship" },
        scope: { zh: "隔代赠与、遗嘱监护人意指定、特殊家庭成员保障安排", tw: "隔代贈與、遺囑監護人指定、特殊家庭成員保障安排", en: "Skip-generation gifts, testamentary guardianship and protection for vulnerable members" },
        del: { zh: "方案意见＋文件起草 · 5–10 个工作日", tw: "方案意見＋文件起草 · 5–10 個工作日", en: "Plan + drafting · 5–10 working days" },
        fee: "time" }
    ]
  },
  {
    id: "shd", noZh: "八", noEn: "08",
    title: { zh: "家企资产隔离与债务防御", tw: "家企資產隔離與債務防禦", en: "Asset Separation & Debt Defense" },
    sub: { zh: "ASSET SEPARATION", tw: "資產隔離", en: "ASSET SEPARATION" },
    items: [
      { no: "8.1", name: { zh: "企业主家庭债务体检", tw: "企業主家庭債務體檢", en: "Family Debt Health Check" },
        scope: { zh: "企业债务与家庭财产混同风险排查、担保链梳理", tw: "企業債務與家庭財產混同風險排查、擔保鏈梳理", en: "Screening commingling risks between business debts and family assets; guarantee chains" },
        del: { zh: "债务体检报告 · 5–10 个工作日", tw: "債務體檢報告 · 5–10 個工作日", en: "Health-check report · 5–10 working days" },
        fee: "fixed" },
      { no: "8.2", name: { zh: "家企隔离架构设计", tw: "家企隔離架構設計", en: "Family-Business Separation Structure" },
        scope: { zh: "持股架构、协议安排与财产归属的隔离设计", tw: "持股架構、協議安排與財產歸屬的隔離設計", en: "Holding structures, agreements and asset-ownership separation design" },
        del: { zh: "架构方案＋落地文件 · 按案报价", tw: "架構方案＋落地文件 · 按案報價", en: "Structure plan + implementation documents · case-by-case" },
        fee: "mix" },
      { no: "8.3", name: { zh: "保单与人身权益安排", tw: "保單與人身權益安排", en: "Insurance & Personal Rights" },
        scope: { zh: "人身保险权益归属、受益人安排与债务隔离边界分析", tw: "人身保險權益歸屬、受益人安排與債務隔離邊界分析", en: "Ownership of life-insurance interests, beneficiary designations and debt-separation limits" },
        del: { zh: "书面意见 · 5 个工作日", tw: "書面意見 · 5 個工作日", en: "Written opinion · 5 working days" },
        fee: "time" }
    ]
  }
];

/* ---------- 表格列标题 ---------- */
const COL_HEAD = {
  zh: { no: "No.", name: "服务项目 Service", scope: "服务内容 Scope", del: "交付物与时限 Deliverables", fee: "收费 Fee" },
  tw: { no: "No.", name: "服務項目 Service", scope: "服務內容 Scope", del: "交付物與時限 Deliverables", fee: "收費 Fee" },
  en: { no: "No.", name: "Service", scope: "Scope", del: "Deliverables & Timeline", fee: "Fee" }
};

/* =========================================================
   渲染逻辑
   ========================================================= */
let currentLang = "tw";

function pick(obj, lang){
  if(obj && obj[lang]) return obj[lang];
  if(obj && obj.zh) return obj.zh;
  if(obj && obj.en) return obj.en;
  return "";
}

function applyI18n(lang){
  document.documentElement.lang = (lang === "tw") ? "zh-HK" : (lang === "zh" ? "zh-CN" : "en");
  document.documentElement.dir = "ltr";
  const dict = I18N[lang] || I18N.zh;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const val = dict[key] !== undefined ? dict[key] : I18N.zh[key];
    if (val !== undefined) el.innerHTML = val;
  });
  document.title = dict.pageTitle || document.title;
  const yearEl = document.querySelector("#year");
  if(yearEl) yearEl.textContent = new Date().getFullYear();
  renderCatalogue(lang);
}

function renderCatalogue(lang){
  const catNav = document.getElementById("catnavContainer");
  const catEl = document.getElementById("catalogue");
  if(!catNav || !catEl) return;
  /* category quick nav */
  catNav.innerHTML = CATALOGUE.map((c, i) =>
    `<a href="#cat-${c.id}" data-cat="${c.id}">${i+1}. ${pick(c.title, lang)}</a>`
  ).join("");
  /* body */
  const head = COL_HEAD[lang] || COL_HEAD.zh;
  catEl.innerHTML = CATALOGUE.map(c => {
    const title = pick(c.title, lang);
    const sub = pick(c.sub, lang);
    const rows = c.items.map(it => {
      const feeKey = it.fee;
      const feeLabel = (FEES_LABEL[lang] && FEES_LABEL[lang][feeKey]) || "";
      const showEn = (lang === "zh" || lang === "tw") && it.name.en;
      return `<tr>
        <td class="svc-no">${it.no}</td>
        <td class="svc-name" data-no="${it.no}">${pick(it.name, lang)}${showEn ? '<small>'+it.name.en+'</small>' : ''}</td>
        <td data-label="${head.scope}">${pick(it.scope, lang)}</td>
        <td data-label="${head.del}">${pick(it.del, lang)}</td>
        <td class="svc-fee" data-label="${head.fee}"><span class="fee-pill">${feeLabel}</span></td>
      </tr>`;
    }).join("");
    return `<div class="cat-block" id="cat-${c.id}">
      <div class="cat-head">
        <div class="cat-no">${lang==='zh' ? c.noZh : c.noEn}</div>
        <div class="cat-title"><h3>${title}</h3><p>${sub}</p></div>
      </div>
      <table class="svc">
        <thead><tr>
          <th>${head.no}</th><th>${head.name}</th><th>${head.scope}</th><th>${head.del}</th><th>${head.fee}</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
  }).join("");
}

/* ---------- init ---------- */
(function(){
  const sel = document.getElementById("languageSelect");
  /* 默认语言：每次打开一律繁体中文（不跟随浏览器语言，也不记忆访客上次的选择） */
  currentLang = "tw";
  sel.value = currentLang;
  applyI18n(currentLang);
  sel.addEventListener("change", () => {
    currentLang = sel.value;
    applyI18n(currentLang);
  });
  /* scroll spy for category chips */
  const blocks = CATALOGUE.map(c => document.getElementById("cat-"+c.id));
  const links = document.querySelectorAll("#catnavContainer a");
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if(en.isIntersecting){
        links.forEach(l => l.classList.toggle("active", l.getAttribute("data-cat") === en.target.id.replace("cat-","")));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  blocks.forEach(b => b && spy.observe(b));
  /* to top + 移动端粘性导航栏自动收起（向下滚动隐藏，向上滚动即现） */
  const toTop = document.getElementById("toTop");
  const headerEl = document.querySelector("header");
  let lastY = window.scrollY, ticking = false, suppressHideUntil = 0;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    toTop.classList.toggle("show", y > 600);
    if(!ticking){
      ticking = true;
      window.requestAnimationFrame(() => {
        if(headerEl){
          const atBottom = y + window.innerHeight >= document.body.scrollHeight - 80;
          const down = y > lastY && y > 220 && Date.now() > suppressHideUntil;
          if(atBottom) headerEl.classList.remove("nav-hidden");
          else headerEl.classList.toggle("nav-hidden", down);
        }
        lastY = y;
        ticking = false;
      });
    }
  }, { passive: true });
  toTop.addEventListener("click", () => {
    if(headerEl) headerEl.classList.remove("nav-hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  /* 点击锚点时保持导航栏可见，避免跳转后标题被遮挡 */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if(a){
      suppressHideUntil = Date.now() + 1000;
      if(headerEl) headerEl.classList.remove("nav-hidden");
    }
  });
})();