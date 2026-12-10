# panpanbuddy.com — 站点说明（给 Claude / 任何 AI 助手）

## 站点定位
- 英文 B2C 目录站 + 批发询盘站，品牌 **Little Companions**，主推产品 **KAKALOOM（SKU KKL25001）**：一款**触摸响应的毛绒陪伴宠物**（摸它会有类宠物的动作和声音）。
- **它不是开放式对话 AI、不是语音助手、不是医疗/治疗器械**。全站已统一这一口径，新内容必须保持。
- 当前状态：**只展示 + 询盘，在线结账关闭**；价格、运费、上市时间都是 TBD。目标市场：美国本土 48 州，从中国发货。
- Design Lab 当前为**纯概念展示 + 意向询盘**模式（DUMIMI 小怪兽系列概念壳体，含 Bolster Lumpy / Tri-Eye Teal / Sunny Spots 及参考画廊），**无在线结账、无押金/付费投票流程**。历史遗留的 5 个付款/投票状态页（`ticket-*` / `funded` / `failed`）保留停用说明且全部 `noindex`、不进 sitemap。
- 目标：Google 自然搜索 + AI 搜索（ChatGPT / Perplexity / Google AI 模式）引用 → 零售/批发询盘。

## 与 aibrobot.com 的关键词边界
- **aibrobot.com**：AI 服务 / 仿生陪伴机器人（会对话、有 AI 能力的机器人）。以下词归它，本站**不写、不抢**：AI companion robot、AI emotional robot、talking robot pet、ChatGPT robot、bionic robot、AI pet robot with voice chat、elderly companion robot。
- **本站只做**：touch-responsive plush pet、interactive plush that reacts to touch、plush companion pet (no app / no Wi‑Fi)、screen-free comfort plush gift、KAKALOOM、Little Companions、wholesale interactive plush（批发）。
- 本站文案里出现 “AI” 只用于否定说明（“not an open-conversation AI”）。若将来产品真加了 AI 对话，先和 aibrobot 的内容分工重新划界再改。
- 上面的“本站只做”词表是**假设**（GSC 目前只有品牌词 kakaloom），需用 GSC 数据验证后再扩写。

## 品牌事实（所有页面、JSON-LD、llms.txt 必须一致）
- 运营主体：Guangzhou PanPanTech Co., Ltd.（PanPanTech）；邮箱 info@panpantechnology.com
- 产品：KAKALOOM KKL25001；供应商资料写 6 岁以上、110×170×220 mm、包装 220×150×275 mm、5V 充电（来源：`../分析报告/卡卡噜_B2C与B2B独立站可行性报告_2026-10-16.md`，**尚未用实物/正式规格书核实，公开规格待核实**）
- 价格：零售价、批发价、MOQ 和交期仍待确认，官网关闭结账。
- 供应商资料称“离线使用、无需配套 App”，页面已写成“supplier materials describe…，待零售版确认”——保持这种措辞。
- 英文名字识别、语音响应、App/Wi‑Fi 功能：**未核实**，不得作为卖点。
- 命名分工：Little Companions 是店铺，Guangzhou PanPanTech Co., Ltd. 是运营主体，KAKALOOM 是商品品牌，panpanbuddy.com 是域名。
- TODO：公司英文地址，用于完成正式公开政策。。

## 内容规范（儿童玩具 + 情绪类产品，红线）
1. **安全认证不能编造**：EN71、ASTM F963、CPC/CPSIA、CE、FCC、UKCA 等，只有拿到**对应 KKL25001 零售版**的完整测试报告（报告编号、实验室、日期）后才能写。供应商 PPT 只有 CE/FCC 图标、没有对应报告 → 现在一律不写，也不要放认证图标。
2. **儿童适用年龄要先定**：供应商标 6+，但美国 12 岁及以下儿童产品需要第三方测试 + CPC；而隐私页写“不面向 13 岁以下儿童”。在用户确定“儿童玩具”还是“成人/礼品收藏”定位之前，不要写任何年龄段、“for kids”、“toddler” 等词。TODO（需法务/用户决定）。
3. **儿童隐私**：若产品或网站面向 13 岁以下（美国 COPPA）或欧盟儿童（GDPR‑K，16 岁以下各国不同），收集数据前要家长同意。网站表单不得设计为收集儿童信息。产品若带麦克风/录音/联网，必须先确认数据处理方式再宣传。隐私页、条款页目前是**律师审阅前草稿**（noindex），不得删掉“draft”标注后假装定稿。
4. **心理/健康功效不能说**：不写 relieves anxiety、reduces loneliness、therapy、mental health、sleep aid、calms children、clinically proven 等。可以写可观察的事实（“reacts to touch with movement and sound”）。全站已有 “We do not make medical, therapeutic or clinical-effect claims” 声明，保留。
5. **IP 授权**：Design Lab 角色为 Eye‑Opening Communication / DUMIMI 的设计，授权状态是 “pending/written license only”。拿到书面授权之前，不扩写 DUMIMI 相关内容、不在首页/广告用这些角色，必要时 noindex。
6. 不确定的事实（价格、交期、认证、功能、电池、材料）一律写 TBD 或留 TODO，不编造。

## SEO / GEO 写作规范
- 每页开头 40–60 词直接回答“这是什么 / 不是什么 / 现在能不能买”，再放询盘入口（contact.html 或 wholesale.html）。
- FAQ 用 FAQPage JSON-LD（index.html、guides.html 已有），问答要和页面可见文字一致。
- 标题 ≤ 60 字符，description ≤ 155 字符。
- 新页面要同步：`sitemap.xml`（改 lastmod）、`llms.txt`、站内导航/内链。
- 不进 sitemap：Design Lab 的 5 个旧状态页（`ticket-*` / `funded` / `failed`）、privacy/terms、404 和 Google 验证文件。

## 技术
- 纯静态 HTML，**GitHub Pages 从 main 分支根目录直接上线**。CNAME 为 www.panpanbuddy.com，DNS 在阿里云。
- 没有构建步骤和本地定时部署。预览见 README-PREVIEW.md。
- 本地相邻目录 `../kakaloom-store` 是 WordPress/WooCommerce 方案的草稿（无 Git 远程），**不是**线上源码。线上唯一编辑源 = 本仓库。
- GA4 使用 G-S13Z8KP7ML（资源 562328060）。公开页面包含 GA4 标签。标记关键事件需要在 GA4 属性中操作。
- GSC：domain 资源 `sc-domain:panpanbuddy.com`，验证文件 `googled76eafbdc95b214b.html`（勿删）。
- 询盘保留邮箱入口。共享 Worker 的状态接口确认本站可用后才显示表单。成功须由后端确认 CRM 或飞书已保存。
- 转化事件为成功保存时的 `generate_lead` 和点击邮箱时的 `contact_click`，不传表单答案。邮件点击代表联系意向。
- `llms.txt` 包含商品、买家指南和联系入口。用 Search Console 实测索引与曝光。

## 数据基线（2026-11-29 体检）
- GSC 近 3 个月：3 点击 / 45 曝光 / CTR 6.7% / 平均排名 11.9。查询词只有 `kakaloom`（3 点击、28 曝光、排名 6.2）和 1 个无关词。
- 网页：首页 29 曝光，product.html 14，journal/what-kakaloom-is 6，contact 4（排名 69.8）。
- 索引：已编入 14；未编入 5（全是“网页会自动重定向”，即 apex/http 版本，正常）。
- GA4 90 天：59 会话；Direct 50（85%，平均互动 4 秒，疑似机器人/自己访问）、Organic 7、Referral 2；关键事件 0。浏览 75 次，首页占 67%。

## 工作流
- 新改动开分支 `seo/<主题>-<MMDD>`，用户确认后合并 main（合并即上线）。
- 远程的 7 个 `cursor/*` 分支内容都已进 main（squash 合并），可以删除，但要用户确认。
- 跨站规范见 `E:\桌面\SEO`（总控）。
