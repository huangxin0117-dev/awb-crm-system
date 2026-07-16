// ═══════════════════════════════════════════
// AWB获客引擎 - 全自动客户开发系统
// Version 1.0 | Pure Vanilla JS + Tailwind CSS
// ═══════════════════════════════════════════

// ── Data Layer ──
const DB = {
  customers: [
    { id:1, company:"晋江鑫达鞋业有限公司", kp:"张建国", phone:"138****5521", industry:"鞋服制造", region:"晋江", employees:280, score:92, grade:"A", status:"待跟进", problems:"客服成本高、多语言询盘响应慢", awbScene:"AI多语客服7×24h", lastContact:"-", source:"天眼查", tags:["跨境电商","产业带"], timeline:[{date:"07-16",event:"线索入库",type:"system"},{date:"07-16",event:"评分92分→A级",type:"system"}] },
    { id:2, company:"石狮宏远纺织科技", kp:"李美华", phone:"159****3387", industry:"纺织服装", region:"石狮", employees:150, score:85, grade:"A", status:"已触达", problems:"订单处理效率低、报价单制作慢", awbScene:"AI智能报价+订单处理", lastContact:"2天前", source:"招聘平台", tags:["外贸","产业带"], timeline:[{date:"07-14",event:"线索入库",type:"system"},{date:"07-14",event:"发送冷启动邮件",type:"email"},{date:"07-16",event:"邮件已打开",type:"email"}] },
    { id:3, company:"德化瓷韵工艺品有限公司", kp:"王志远", phone:"137****8892", industry:"陶瓷工艺", region:"德化", employees:80, score:78, grade:"B", status:"有意向", problems:"多语种邮件回复慢、产品描述翻译质量差", awbScene:"AI多语邮件+产品描述生成", lastContact:"1天前", source:"电商平台", tags:["出口","产业带"], timeline:[{date:"07-12",event:"线索入库",type:"system"},{date:"07-12",event:"发送邮件",type:"email"},{date:"07-13",event:"邮件打开",type:"email"},{date:"07-15",event:"客户回复：有兴趣了解",type:"reply"},{date:"07-15",event:"分配销售→张三",type:"handoff"}] },
    { id:4, company:"安溪铁观音茶业集团", kp:"陈志明", phone:"186****2210", industry:"茶叶", region:"安溪", employees:60, score:73, grade:"B", status:"待跟进", problems:"电商运营内容产出慢、客服重复问题多", awbScene:"AI内容生成+智能客服", lastContact:"-", source:"产业带园区", tags:["电商","产业带"], timeline:[{date:"07-16",event:"线索入库",type:"system"}] },
    { id:5, company:"南安恒达建材贸易", kp:"林小燕", phone:"158****6643", industry:"建材贸易", region:"南安", employees:45, score:68, grade:"B", status:"已触达", problems:"报价单制作繁琐、客户跟进不及时", awbScene:"AI报价单+客户跟进提醒", lastContact:"5天前", source:"企查查", tags:["贸易"], timeline:[{date:"07-11",event:"线索入库",type:"system"},{date:"07-11",event:"发送邮件",type:"email"},{date:"07-13",event:"企微添加申请",type:"wechat"}] },
    { id:6, company:"泉州速通跨境电商", kp:"黄晓峰", phone:"139****7754", industry:"跨境电商", region:"泉州", employees:120, score:95, grade:"A", status:"已成交", problems:"多平台运营效率低、listing翻译成本高", awbScene:"AI listing批量生成+多平台管理", lastContact:"今天", source:"天眼查", tags:["跨境电商","高潜"], timeline:[{date:"07-01",event:"线索入库",type:"system"},{date:"07-01",event:"A级→人工跟进",type:"handoff"},{date:"07-03",event:"电话沟通30分钟",type:"call"},{date:"07-05",event:"Demo演示",type:"demo"},{date:"07-08",event:"签约2000元版",type:"deal"}] },
    { id:7, company:"福建优品食品出口", kp:"周明", phone:"150****4421", industry:"食品出口", region:"泉州", employees:200, score:82, grade:"A", status:"有意向", problems:"合规文件处理慢、多语种沟通障碍", awbScene:"AI文件处理+多语沟通", lastContact:"3天前", source:"展会名录", tags:["出口"], timeline:[{date:"07-10",event:"展会名录入库",type:"system"},{date:"07-11",event:"电话首拨",type:"call"},{date:"07-13",event:"客户表示感兴趣",type:"reply"}] },
    { id:8, company:"厦门智创教育科技", kp:"吴婷", phone:"183****1198", industry:"教育培训", region:"厦门", employees:35, score:65, grade:"B", status:"待触达", problems:"课件研发慢、学员答疑人力重", awbScene:"AI课件生成+智能答疑", lastContact:"-", source:"LinkedIn", tags:["教育"], timeline:[{date:"07-16",event:"LinkedIn采集入库",type:"system"}] },
    { id:9, company:"莆田优品鞋业贸易", kp:"杨建军", phone:"135****9982", industry:"鞋业贸易", region:"莆田", employees:90, score:55, grade:"C", status:"培育中", problems:"客户管理混乱、跟进记录缺失", awbScene:"AI客户管理+智能提醒", lastContact:"14天前", source:"招聘平台", tags:["贸易"], timeline:[{date:"07-02",event:"线索入库",type:"system"},{date:"07-02",event:"发送培育邮件",type:"email"}] },
    { id:10, company:"漳州海通物流", kp:"赵文斌", phone:"188****3356", industry:"物流", region:"漳州", employees:180, score:48, grade:"C", status:"培育中", problems:"单据处理效率低、信息传递慢", awbScene:"AI单据处理+信息自动化", lastContact:"21天前", source:"企查查", tags:["物流"], timeline:[{date:"06-25",event:"线索入库",type:"system"}] },
  ],
  dataSources: [
    { id:1, name:"天眼查API", type:"api", status:"running", lastRun:"10分钟前", todayCount:342, total:5280, config:{industry:"跨境电商/外贸/制造业",region:"福建省",empMin:"10",empMax:"500"}, fields:["企业名称","法人","注册资本","行业","地区","员工规模","联系方式"] },
    { id:2, name:"企查查API", type:"api", status:"running", lastRun:"25分钟前", todayCount:189, total:3120, config:{industry:"电商零售/教育培训",region:"福建省",empMin:"5",empMax:"300"}, fields:["企业名称","联系方式","行业分类","注册时间","经营状态"] },
    { id:3, name:"Boss直聘-招聘动态", type:"scraper", status:"running", lastRun:"1小时前", todayCount:67, total:1890, config:{keywords:"客服/运营/AI/外贸",region:"泉州/厦门/福州"}, fields:["企业名称","招聘岗位","薪资范围","HR联系方式"] },
    { id:4, name:"1688商家名录", type:"scraper", status:"paused", lastRun:"昨天", todayCount:0, total:2450, config:{category:"鞋服/建材/陶瓷/食品",region:"福建"}, fields:["店铺名称","主营产品","联系方式","经营年限"] },
    { id:5, name:"产业带园区名录", type:"manual", status:"running", lastRun:"今天", todayCount:23, total:680, config:{parks:"晋江鞋都/石狮纺织城/德化陶瓷街/安溪茶都"}, fields:["企业名称","园区","主营","联系方式"] },
    { id:6, name:"展会参展商名录", type:"import", status:"idle", lastRun:"3天前", todayCount:0, total:420, config:{events:"广交会/华交会/跨境电商展"}, fields:["企业名称","展位号","行业","联系方式"] },
  ],
  scoringRules: [
    { id:1, dimension:"企业规模匹配度", weight:20, rules:[{condition:"员工50-500人",score:20},{condition:"员工10-50人",score:15},{condition:"员工1-10人",score:8},{condition:"员工500人以上",score:12}] },
    { id:2, dimension:"行业匹配度", weight:20, rules:[{condition:"跨境电商/外贸",score:20},{condition:"电商零售",score:18},{condition:"教育/金融/医疗",score:15},{condition:"其他行业",score:10}] },
    { id:3, dimension:"数字化成熟度", weight:15, rules:[{condition:"已使用SaaS/CRM",score:15},{condition:"有官网/小程序",score:10},{condition:"纯线下",score:5}] },
    { id:4, dimension:"痛点信号强度", weight:20, rules:[{condition:"在招客服/运营岗",score:20},{condition:"招聘AI相关岗",score:18},{condition:"近期发布降本增效",score:15},{condition:"无明显信号",score:5}] },
    { id:5, dimension:"触达可行性", weight:15, rules:[{condition:"有决策人联系方式",score:15},{condition:"有企业邮箱",score:10},{condition:"仅有公司名",score:5}] },
    { id:6, dimension:"时效信号", weight:10, rules:[{condition:"近期融资/扩张",score:10},{condition:"近期参加展会",score:8},{condition:"无明显信号",score:3}] },
  ],
  sopTemplates: {
    cold_email: { name:"冷启动邮件", channel:"邮件", target:"B级新线索", steps:[
      {day:"Day 0",action:"发送行业定制化开场邮件",template:"[公司名]的[部门]还在加班吗？",auto:true},
      {day:"Day 2",action:"未打开→换标题重发",template:"回复：同行企业效率提升案例",auto:true},
      {day:"Day 4",action:"已打开→发送案例邮件",template:"[同行业]用AWB月省XX万实录",auto:true},
      {day:"Day 7",action:"未响应→电话跟进",template:"3分钟快速介绍+约Demo",auto:false},
    ]},
    wechat_add: { name:"企微添加序列", channel:"企业微信", target:"A/B级线索", steps:[
      {day:"Day 0",action:"发送好友申请",template:"张总好，AWB的[名字]，帮[行业]企业用AI提效",auto:true},
      {day:"Day 1",action:"通过后发自我介绍",template:"感谢通过！我们专做[行业]AI工具，已有XX家客户",auto:false},
      {day:"Day 3",action:"发送痛点问题",template:"您团队目前[痛点场景]是怎么处理的？",auto:false},
      {day:"Day 5",action:"发送案例",template:"[同行案例]接入AWB后的效果对比",auto:false},
    ]},
    phone_call: { name:"电话跟进", channel:"电话", target:"有意向客户", steps:[
      {day:"接通",action:"自我介绍+痛点确认",template:"我是AWB的[名字]，注意到贵司在做[业务]...",auto:false},
      {day:"3分钟",action:"场景化Demo",template:"用客户实际场景演示AWB功能",auto:false},
      {day:"5分钟",action:"算账+逼单",template:"2000块=不到半个月人工成本...",auto:false},
      {day:"结束",action:"确认下一步",template:"约Demo/发方案/锁名额",auto:false},
    ]},
    upsell: { name:"升舱触发", channel:"多渠道", target:"已成交客户", steps:[
      {day:"Day 7",action:"推送使用周报",template:"本周AWB帮您处理了XX条消息",auto:true},
      {day:"Day 14",action:"推送效果对比",template:"vs人工节省XX小时，效率提升XX%",auto:true},
      {day:"Day 30",action:"月度ROI报告",template:"本月为您节省成本约XX元",auto:false},
      {day:"触发",action:"用量达80%",template:"升级入门版享10倍容量+高级功能",auto:true},
    ]},
  },
  scripts: {
    cold: [
      {t:"跨境电商 - 邮件开场",ch:"邮件",c:"标题：[公司名]的客服团队还在加班到凌晨吗？\n\n张总您好，\n我们是AWB智能办公团队。注意到贵司在速卖通/Temu上有多个店铺，想必客服团队压力不小。\n\n我们的客户[同类型企业]接入AWB后客服响应速度提升5倍，人力成本直降40%。\n\n现在有2000元体验名额，想邀请您试用两周。",tip:"标题要有公司名+具体痛点，打开率提升3倍"},
      {t:"企微 - 通用开场",ch:"企微",c:"张总您好，我是AWB的[名字]。注意到贵司在[行业]做得很好，我们最近在帮同行业企业用AI提效——每天省2-3小时重复性工作。\n\n有个2000块体验名额想推荐给您，方便加微信聊5分钟吗？",tip:"企微开场控制在100字内，核心是同行证明+低门槛邀请"},
    ],
    pain: [
      {t:"痛点挖掘四问法",ch:"电话/微信",c:"第一问（现状）：\"张总，您现在客服/运营团队几个人？每天大概处理多少询盘/消息？\"\n\n第二问（痛点）：\"团队最头疼的是什么？是回复速度跟不上，还是重复问题太多占用时间？\"\n\n第三问（成本）：\"一个客服月薪多少？加上社保和管理成本，一个人一年大概花多少钱？\"\n\n第四问（机会）：\"如果有个工具能24小时自动回复80%的常见问题，相当于多了半个客服但不花工资——您愿意试试吗？\"",tip:"先问、再听、最后给方案。让客户自己说出痛点"},
    ],
    demo: [
      {t:"Demo演示 - 场景化讲解",ch:"面对面/视频",c:"\"张总，我直接用您公司的实际场景演示给您看：\n\n场景1：客户凌晨2点在您的独立站留言问产品价格和MOQ。\n传统方式：第二天早上客服上班才看到，客户可能已经找了别家。\nAWB方式：3秒内自动回复，专业报价+引导下单。\n\n场景2：您要做一批新产品的listing。\n传统方式：运营花2天写10条listing，还要找人翻译。\nAWB方式：10分钟批量生成50条多语种listing。\n\n这就是2000块能做到的事。您觉得值不值？\"",tip:"Demo一定要用客户的真实业务场景"},
    ],
    close: [
      {t:"算账逼单法",ch:"电话/微信",c:"\"张总，帮您算笔账：在泉州招一个客服，底薪4000+社保+管理，一个月至少6000。\nAWB 2000块，不到半个月人工成本，但能24小时工作。\n凌晨3点秒回客户询盘——一个人做不到，AWB可以。\n这不是省钱，是赚到别人赚不到的钱。\"",tip:"核心公式：一个痛点+一笔人力账+一个人做不到的地方"},
      {t:"限时限量法",ch:"电话/微信",c:"\"张总，这批2000元体验名额本月只剩最后XX个了，按区域配额的。\n今天确认我帮您锁一个，明天开始团队就能体验了。\"",tip:"名额数据要真实可查，真实>套路"},
      {t:"试用承诺法",ch:"电话/微信",c:"\"这样，您不用做太大决定。2000块就是个体验价，您先用两周看看效果。\n如果觉得不值这个钱，随时告诉我。但我相信您用了之后只会想升级，不会想退。\"",tip:"降低决策门槛，强调\"试\"的心态"},
    ],
    upsell: [
      {t:"数据驱动升舱",ch:"电话",c:"\"张总，您用AWB一个月了，日均处理XX条消息，省了XX小时。\n2000元版像自行车，能骑但跑不远。升级入门版，速度翻10倍。\n入门版2万，相当于多请一个不睡觉的客服，一年省15万人力成本。\"",tip:"用客户自己的使用数据说话，比任何案例都有说服力"},
    ],
    objection: [
      {t:"\"太贵了\"",ch:"通用",c:"\"张总，2000块分摊到一年，每天不到6块钱。您请客户喝杯咖啡都不止这个数。\n但它每天能帮您多接待30%的客户、多处理50%的重复工作。这不是花钱，是投资。\"",tip:"把总价拆解成日均成本，降低感知价格"},
      {t:"\"我再考虑一下\"",ch:"通用",c:"\"理解。这样，您先不用做决定，我用您公司的数据给您做个免费的效果预估。\n如果结果不理想，您就当了解了个新工具；如果结果还不错，您再考虑也不迟。\"",tip:"用\"免费效果预估\"消除拖延，给一个无风险的下一步"},
      {t:"\"我们已经有AI工具了\"",ch:"通用",c:"\"那太好了，说明您已经在享受AI的红利了。\nAWB和您现在用的工具不冲突——您现在用的可能是通用型聊天AI，AWB是专门针对[客户行业]场景优化的。\n相当于一个是瑞士军刀，一个是专业手术刀。\"",tip:"不对抗竞品，而是定位为\"互补\""},
    ],
    industry: [
      {t:"晋江鞋服产业带",ch:"面对面/电话",c:"\"王总，晋江做鞋服的老板我见了不少，大家最头疼的就是两件事：\n一是电商运营——一个款式要写详情页、主图文案、短视频脚本，一个运营一天最多搞5个款。\n二是客服——买家问来问去就那几个问题：尺码、材质、发货时间。\n\nAWB能帮您把运营产出翻5倍——50个款的文案10分钟搞定。\n客服那边80%的重复问题自动回复。\n2000块钱，比多请半个运营便宜多了。\"",tip:"产业带话术核心：说行业黑话、举行业案例、算行业成本"},
      {t:"德化陶瓷产业带",ch:"面对面/电话",c:"\"李总，德化做陶瓷出口的老板，是不是经常遇到这种情况：\n国外客户发邮件问报价，您得翻译邮件、查库存、算运费，一封信来回半天。\n遇到小语种国家——西班牙语、阿拉伯语——还得花钱找翻译。\n\nAWB直接帮您秒回多语种邮件，自动匹配产品报价模板。\n您的竞争对手可能已经在用了，谁先响应谁就拿单。2000块钱试试？\"",tip:"出口型企业特别在意\"响应速度\"和\"多语言能力\""},
    ],
  },
};

// ── State ──
let state = {
  currentTab: "dashboard",
  selectedCustomer: null,
  selectedSource: null,
  scriptCategory: "cold",
  activeSop: "cold_email",
  searchQuery: "",
  gradeFilter: "all",
  statusFilter: "all",
  expandedRule: 1,
  outreachRunning: false,
  outreachProgress: 0,
};

// ── Router ──
const TABS = [
  { id:"dashboard", icon:"bar-chart-3", label:"数据看板" },
  { id:"collect", icon:"database", label:"数据采集" },
  { id:"customers", icon:"users", label:"客户库" },
  { id:"scoring", icon:"sliders", label:"评分规则" },
  { id:"outreach", icon:"send", label:"批量触达" },
  { id:"scripts", icon:"file-text", label:"话术库" },
  { id:"sop", icon:"target", label:"SOP引擎" },
  { id:"pipeline", icon:"trending-up", label:"转化漏斗" },
];

function navigate(tabId) {
  state.currentTab = tabId;
  render();
}

// ── Render Engine ──
function render() {
  renderNav();
  renderContent();
  if (window.lucide) lucide.createIcons();
}

function renderNav() {
  const nav = document.getElementById("nav-menu");
  nav.innerHTML = TABS.map(t => `
    <button class="nav-item ${state.currentTab===t.id?'active':''}" onclick="navigate('${t.id}')">
      <i data-lucide="${t.icon}"></i> ${t.label}
    </button>
  `).join("");
}

function renderContent() {
  const main = document.getElementById("main-content");
  const renderers = {
    dashboard: renderDashboard,
    collect: renderCollect,
    customers: renderCustomers,
    scoring: renderScoring,
    outreach: renderOutreach,
    scripts: renderScripts,
    sop: renderSop,
    pipeline: renderPipeline,
  };
  const fn = renderers[state.currentTab] || renderDashboard;
  main.innerHTML = `<div class="animate-in">${fn()}</div>`;
  if (window.lucide) lucide.createIcons();
}

// ═══════════════════════════════════════════
// MODULE: Dashboard
// ═══════════════════════════════════════════
function renderDashboard() {
  const stats = [
    { label:"线索总量", value:"12,847", sub:"+1,204 本周", icon:"database" },
    { label:"今日触达", value:"247", sub:"目标500/天", icon:"send" },
    { label:"意向客户", value:"89", sub:"+12 今天", icon:"target" },
    { label:"本周成交", value:"23", sub:"+8 vs上周", icon:"check-circle-2" },
    { label:"升舱数", value:"5", sub:"转化率21.7%", icon:"trending-up" },
    { label:"营收(万)", value:"4.6", sub:"2000元版", icon:"zap" },
  ];
  const dailyTrend = [32,45,38,52,67,48,71,63,55,82,74,89,95,78];
  const maxVal = Math.max(...dailyTrend);
  const sources = [
    {name:"天眼查API",pct:41},{name:"企查查API",pct:24},{name:"招聘平台",pct:15},{name:"电商平台",pct:11},{name:"产业带/展会",pct:9},
  ];
  const todos = [
    {t:"跟进3个A级意向客户（德化瓷韵/福建优品/安溪铁观音）",p:"high"},
    {t:"发送42封触达邮件（B级新线索）",p:"medium"},
    {t:"回复5个企微消息",p:"high"},
    {t:"处理2个升舱线索（速通跨境/恒达建材）",p:"medium"},
    {t:"审核新采集线索127条",p:"low"},
  ];
  const engines = [
    {l:"数据采集引擎",s:"运行中",ok:true},{l:"智能评分引擎",s:"运行中",ok:true},
    {l:"邮件触达引擎",s:"运行中",ok:true},{l:"企微SCRM对接",s:"异常-限流",ok:false},
    {l:"AI外呼引擎",s:"待机中",ok:true},{l:"短信网关",s:"运行中",ok:true},
  ];

  return `
    <div class="p-6 space-y-5">
      <div class="flex-between">
        <div><h2 class="text-xl font-bold text-gray-800">数据看板</h2><p class="text-gray-500 text-sm">实时获客全链路监控</p></div>
        <span class="badge badge-green flex items-center gap-1"><span class="status-dot status-running pulse-dot"></span>系统运行中</span>
      </div>
      <div class="grid-6">
        ${stats.map(s => `<div class="stat-card"><div class="flex-between"><p class="stat-label">${s.label}</p><i data-lucide="${s.icon}" class="w-4 h-4 text-gray-300"></i></div><p class="stat-value">${s.value}</p><p class="stat-sub">${s.sub}</p></div>`).join("")}
      </div>
      <div class="grid-3" style="grid-template-columns: 2fr 1fr;">
        <div class="card"><div class="card-body">
          <h3 class="font-semibold text-gray-800 text-sm mb-3">每日触达趋势（近14天）</h3>
          <div class="bar-chart">${dailyTrend.map((v,i) => `<div class="bar" style="height:${(v/maxVal)*100}%"><span class="bar-label">${v}</span></div>`).join("")}</div>
          <div class="flex-between mt-2 text-xs text-gray-400"><span>7/3</span><span>7/10</span><span>7/16</span></div>
        </div></div>
        <div class="card"><div class="card-body">
          <h3 class="font-semibold text-gray-800 text-sm mb-3">线索来源分布</h3>
          <div class="space-y-2">${sources.map(s => `<div><div class="flex-between text-xs mb-1"><span class="text-gray-600">${s.name}</span><span class="text-gray-400">${s.pct}%</span></div><div class="progress-bar"><div class="progress-fill" style="width:${s.pct}%"></div></div></div>`).join("")}</div>
        </div></div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-body">
          <h3 class="font-semibold text-gray-800 text-sm mb-3">今日待办</h3>
          <div class="space-y-1.5">${todos.map(t => `<div class="flex items-center gap-2 p-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-blue-50"><div class="w-2 h-2 rounded-full flex-shrink-0 ${t.p==='high'?'bg-red-400':t.p==='medium'?'bg-yellow-400':'bg-gray-300'}"></div><span class="text-xs text-gray-700 flex-1">${t.t}</span><i data-lucide="chevron-right" class="w-3 h-3 text-gray-300"></i></div>`).join("")}</div>
        </div></div>
        <div class="card"><div class="card-body">
          <h3 class="font-semibold text-gray-800 text-sm mb-3">系统引擎状态</h3>
          <div class="space-y-2">${engines.map(e => `<div class="flex-between py-1"><span class="text-xs text-gray-600">${e.l}</span><span class="badge ${e.ok?'badge-green':'badge-red'}">${e.s}</span></div>`).join("")}</div>
        </div></div>
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════
// MODULE: Data Collection
// ═══════════════════════════════════════════
function renderCollect() {
  const sel = state.selectedSource;
  const typeIcons = { api:"globe", scraper:"activity", manual:"building-2", import:"file-text" };
  const typeColors = { api:"text-blue-500", scraper:"text-orange-500", manual:"text-green-500", import:"text-purple-500" };
  const statusMap = { running:{label:"运行中",dot:"status-running"}, paused:{label:"已暂停",dot:"status-paused"}, idle:{label:"空闲",dot:"status-idle"} };

  return `
    <div class="p-6 space-y-5">
      <div class="flex-between">
        <div><h2 class="text-xl font-bold text-gray-800">数据采集</h2><p class="text-gray-500 text-sm">多源线索采集引擎 · 自动清洗去重入库</p></div>
        <div class="flex gap-2">
          <button class="btn btn-primary btn-sm" onclick="showModal('newTask')"><i data-lucide="plus" class="w-4 h-4"></i> 新建采集任务</button>
          <button class="btn btn-secondary btn-sm"><i data-lucide="refresh-cw" class="w-4 h-4"></i> 全量刷新</button>
        </div>
      </div>
      <div class="grid-3">
        <div class="stat-card"><p class="stat-label">今日采集</p><p class="stat-value">621</p><p class="stat-sub text-green-600">+18% vs昨日</p></div>
        <div class="stat-card"><p class="stat-label">去重后有效</p><p class="text-2xl font-bold text-blue-600 mt-1">487</p><p class="stat-sub">有效率 78.4%</p></div>
        <div class="stat-card"><p class="stat-label">自动评分完成</p><p class="text-2xl font-bold text-green-600 mt-1">487</p><p class="stat-sub">A级:32 B级:189 C级:266</p></div>
      </div>
      <div class="flex gap-4">
        <div class="flex-1 space-y-3">
          ${DB.dataSources.map(src => `
            <div class="card p-4 cursor-pointer hover:shadow-sm ${sel===src.id?'ring-2 ring-blue-400':''}" onclick="state.selectedSource=${src.id};render()">
              <div class="flex-between mb-2">
                <div class="flex items-center gap-2">
                  <i data-lucide="${typeIcons[src.type]}" class="w-4 h-4 ${typeColors[src.type]}"></i>
                  <span class="font-medium text-gray-800 text-sm">${src.name}</span>
                  <span class="badge badge-gray">${src.type}</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="status-dot ${statusMap[src.status].dot}"></span>
                  <span class="text-xs ${src.status==='running'?'text-green-600':src.status==='paused'?'text-yellow-600':'text-gray-400'}">${statusMap[src.status].label}</span>
                </div>
              </div>
              <div class="flex gap-4 text-xs text-gray-500">
                <span>上次: ${src.lastRun}</span><span>今日: ${src.todayCount}条</span><span>累计: ${src.total.toLocaleString()}条</span>
              </div>
            </div>
          `).join("")}
        </div>
        ${sel ? renderSourceDetail(DB.dataSources.find(s=>s.id===sel)) : ''}
      </div>
    </div>
  `;
}

function renderSourceDetail(src) {
  if (!src) return '';
  const fieldMappings = [
    {src:"企业名称",dst:"company",ok:true},{src:"法人/联系人",dst:"kp",ok:true},
    {src:"联系方式",dst:"phone",ok:true},{src:"行业分类",dst:"industry",ok:true},
    {src:"地区",dst:"region",ok:true},{src:"员工规模",dst:"employees",ok:src.type==='api'},
  ];
  return `
    <div class="w-80 flex-shrink-0 space-y-4">
      <div class="card p-4">
        <div class="flex-between mb-3">
          <h3 class="font-semibold text-gray-800 text-sm">${src.name}</h3>
          <button class="btn-icon" onclick="state.selectedSource=null;render()"><i data-lucide="x" class="w-4 h-4"></i></button>
        </div>
        <div class="space-y-3">
          <div>
            <p class="text-xs text-gray-400 mb-1">采集配置</p>
            ${Object.entries(src.config).map(([k,v]) => `<div class="flex-between text-xs py-1 border-b border-gray-50"><span class="text-gray-500">${k}</span><span class="text-gray-700 text-right">${v}</span></div>`).join("")}
          </div>
          <div>
            <p class="text-xs text-gray-400 mb-1">采集字段</p>
            <div class="flex flex-wrap gap-1">${src.fields.map(f => `<span class="badge badge-blue">${f}</span>`).join("")}</div>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-primary btn-sm btn-block"><i data-lucide="play" class="w-3 h-3"></i> ${src.status==='running'?'暂停':'启动'}</button>
            <button class="btn btn-secondary btn-sm btn-block"><i data-lucide="edit-3" class="w-3 h-3"></i> 编辑</button>
          </div>
        </div>
      </div>
      <div class="card p-4">
        <h3 class="font-semibold text-gray-800 text-sm mb-2">字段映射 → CRM</h3>
        <div class="space-y-2">
          ${fieldMappings.map(m => `
            <div class="flex items-center gap-2 text-xs">
              <span class="bg-gray-100 px-2 py-1 rounded flex-1 text-center text-gray-600">${m.src}</span>
              <i data-lucide="chevron-right" class="w-3 h-3 text-gray-300"></i>
              <span class="px-2 py-1 rounded flex-1 text-center ${m.ok?'bg-green-50 text-green-700':'bg-red-50 text-red-600'}">${m.dst}</span>
              <i data-lucide="${m.ok?'check-circle-2':'alert-circle'}" class="w-3 h-3 ${m.ok?'text-green-500':'text-red-400'}"></i>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════
// MODULE: Customers
// ═══════════════════════════════════════════
function renderCustomers() {
  const gradeColors = {A:"badge-green",B:"badge-blue",C:"badge-gray"};
  const statusColors = {"待跟进":"badge-yellow","已触达":"badge-blue","有意向":"badge-green","已成交":"badge-purple","待触达":"badge-gray","培育中":"badge-orange"};
  const timelineIcons = {system:"settings",email:"mail",call:"phone",wechat:"message-square",reply:"check-circle-2",handoff:"trending-up",demo:"eye",deal:"award"};
  const timelineColors = {system:"bg-gray-200 text-gray-500",email:"bg-blue-100 text-blue-600",call:"bg-green-100 text-green-600",wechat:"bg-indigo-100 text-indigo-600",reply:"bg-yellow-100 text-yellow-600",handoff:"bg-purple-100 text-purple-600",demo:"bg-cyan-100 text-cyan-600",deal:"bg-green-200 text-green-700"};

  let filtered = DB.customers.filter(c => {
    const ms = !state.searchQuery || c.company.includes(state.searchQuery) || c.kp.includes(state.searchQuery) || c.industry.includes(state.searchQuery);
    const mg = state.gradeFilter==='all' || c.grade===state.gradeFilter;
    const mst = state.statusFilter==='all' || c.status===state.statusFilter;
    return ms && mg && mst;
  });
  const sel = state.selectedCustomer ? DB.customers.find(c=>c.id===state.selectedCustomer) : null;

  return `
    <div class="p-6 space-y-4">
      <div class="flex-between">
        <div><h2 class="text-xl font-bold text-gray-800">客户库</h2><p class="text-gray-500 text-sm">${DB.customers.length} 条线索 · 自动采集+智能评分</p></div>
        <button class="btn btn-primary btn-sm"><i data-lucide="plus" class="w-4 h-4"></i> 手动添加</button>
      </div>
      <div class="flex gap-3">
        <div class="relative flex-1"><i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"></i>
          <input class="form-input pl-9" placeholder="搜索企业、KP、行业..." value="${state.searchQuery}" oninput="state.searchQuery=this.value;render()">
        </div>
        <select class="form-select" style="width:auto" onchange="state.gradeFilter=this.value;render()">
          <option value="all" ${state.gradeFilter==='all'?'selected':''}>全部等级</option>
          <option value="A" ${state.gradeFilter==='A'?'selected':''}>A级</option>
          <option value="B" ${state.gradeFilter==='B'?'selected':''}>B级</option>
          <option value="C" ${state.gradeFilter==='C'?'selected':''}>C级</option>
        </select>
        <select class="form-select" style="width:auto" onchange="state.statusFilter=this.value;render()">
          <option value="all" ${state.statusFilter==='all'?'selected':''}>全部状态</option>
          <option value="待跟进" ${state.statusFilter==='待跟进'?'selected':''}>待跟进</option>
          <option value="已触达" ${state.statusFilter==='已触达'?'selected':''}>已触达</option>
          <option value="有意向" ${state.statusFilter==='有意向'?'selected':''}>有意向</option>
          <option value="已成交" ${state.statusFilter==='已成交'?'selected':''}>已成交</option>
          <option value="培育中" ${state.statusFilter==='培育中'?'selected':''}>培育中</option>
        </select>
      </div>
      <div class="flex gap-4">
        <div class="flex-1 card overflow-hidden">
          <table class="data-table">
            <thead><tr>
              <th>企业/KP</th><th>行业/地区</th><th class="center">评分</th><th class="center">等级</th><th class="center">状态</th><th class="center">操作</th>
            </tr></thead>
            <tbody>
              ${filtered.map(c => `
                <tr onclick="state.selectedCustomer=${c.id};render()">
                  <td><p class="font-medium text-gray-800">${c.company}</p><p class="text-xs text-gray-500">${c.kp} · ${c.phone}</p></td>
                  <td><p class="text-gray-700">${c.industry}</p><p class="text-xs text-gray-400">${c.region} · ${c.employees}人</p></td>
                  <td class="center"><span class="font-bold ${c.score>=80?'text-green-600':c.score>=60?'text-blue-600':'text-gray-500'}">${c.score}</span></td>
                  <td class="center"><span class="badge ${gradeColors[c.grade]}">${c.grade}</span></td>
                  <td class="center"><span class="badge ${statusColors[c.status]}">${c.status}</span></td>
                  <td><div class="flex justify-center gap-1">
                    <button class="btn-icon hover:bg-green-100" title="打电话"><i data-lucide="phone" class="w-3.5 h-3.5 text-green-600"></i></button>
                    <button class="btn-icon hover:bg-blue-100" title="加微信"><i data-lucide="message-square" class="w-3.5 h-3.5 text-blue-600"></i></button>
                    <button class="btn-icon hover:bg-yellow-100" title="发短信"><i data-lucide="smartphone" class="w-3.5 h-3.5 text-yellow-600"></i></button>
                  </div></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        ${sel ? `
          <div class="w-80 flex-shrink-0 space-y-4">
            <div class="card p-4">
              <div class="flex-between mb-3"><h3 class="font-semibold text-gray-800 text-sm">客户详情</h3><button class="btn-icon" onclick="state.selectedCustomer=null;render()"><i data-lucide="x" class="w-4 h-4"></i></button></div>
              <p class="font-medium text-gray-800">${sel.company}</p>
              <p class="text-sm text-gray-500">${sel.kp} · ${sel.phone}</p>
              <div class="grid-2 mt-3">
                ${[{l:"行业",v:sel.industry},{l:"规模",v:sel.employees+"人"},{l:"评分",v:sel.score+"分/"+sel.grade+"级"},{l:"来源",v:sel.source}].map(i => `<div class="bg-gray-50 rounded p-2"><p class="text-xs text-gray-400">${i.l}</p><p class="text-xs font-medium">${i.v}</p></div>`).join("")}
              </div>
              <div class="bg-blue-50 rounded-lg p-2.5 mt-3"><p class="text-xs text-blue-600 font-medium mb-1">AWB预测痛点</p><p class="text-xs text-gray-700">${sel.problems}</p></div>
              <div class="bg-green-50 rounded-lg p-2.5 mt-2"><p class="text-xs text-green-600 font-medium mb-1">推荐AWB场景</p><p class="text-xs text-gray-700">${sel.awbScene}</p></div>
              <div class="flex flex-wrap gap-1 mt-2">${sel.tags.map(t => `<span class="badge badge-gray">${t}</span>`).join("")}</div>
              <div class="space-y-2 mt-3">
                <button class="btn btn-success btn-sm btn-block"><i data-lucide="phone-call" class="w-3.5 h-3.5"></i> 拨打电话</button>
                <button class="btn btn-primary btn-sm btn-block"><i data-lucide="message-square" class="w-3.5 h-3.5"></i> 添加企微</button>
              </div>
            </div>
            <div class="card p-4">
              <h3 class="font-semibold text-gray-800 text-sm mb-3">交互时间线</h3>
              <div class="space-y-2">
                ${sel.timeline.map(t => `<div class="timeline-item"><div class="timeline-icon ${timelineColors[t.type]||'bg-gray-200 text-gray-500'}"><i data-lucide="${timelineIcons[t.type]||'settings'}" class="w-3 h-3"></i></div><div class="timeline-content"><p class="text-xs text-gray-700">${t.event}</p><p class="text-xs text-gray-400">${t.date}</p></div></div>`).join("")}
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════
// MODULE: Scoring
// ═══════════════════════════════════════════
function renderScoring() {
  const totalWeight = DB.scoringRules.reduce((s,r) => s + r.weight, 0);
  const grades = [
    {label:"A级 (80-100分)",count:423,color:"green",desc:"24h内人工跟进"},
    {label:"B级 (60-79分)",count:1847,color:"blue",desc:"自动序列+3天跟进"},
    {label:"C级 (40-59分)",count:3892,color:"yellow",desc:"长期培育"},
    {label:"D级 (<40分)",count:6685,color:"gray",desc:"月度激活"},
  ];

  return `
    <div class="p-6 space-y-5">
      <div class="flex-between">
        <div><h2 class="text-xl font-bold text-gray-800">评分规则引擎</h2><p class="text-gray-500 text-sm">客户自动评分模型 · 总分100分</p></div>
        <div class="flex items-center gap-3">
          <span class="badge ${totalWeight===100?'badge-green':'badge-red'}">总权重: ${totalWeight}/100</span>
          <button class="btn btn-primary btn-sm"><i data-lucide="save" class="w-4 h-4"></i> 保存规则</button>
        </div>
      </div>
      <div class="grid-4">
        ${grades.map(g => `<div class="stat-card"><p class="stat-label">${g.label}</p><p class="stat-value">${g.count.toLocaleString()}</p><p class="stat-sub ${g.color==='green'?'text-green-600':g.color==='blue'?'text-blue-600':g.color==='yellow'?'text-yellow-600':'text-gray-500'}">${g.desc}</p></div>`).join("")}
      </div>
      <div class="card p-5">
        <h3 class="font-semibold text-gray-800 text-sm mb-4">评分维度配置</h3>
        <div class="space-y-3">
          ${DB.scoringRules.map(rule => `
            <div class="border border-gray-100 rounded-lg overflow-hidden">
              <div class="flex items-center gap-3 p-3 bg-gray-50 cursor-pointer hover:bg-gray-100" onclick="state.expandedRule=state.expandedRule===${rule.id}?null:${rule.id};render()">
                <i data-lucide="chevron-down" class="w-4 h-4 text-gray-400 transition-transform ${state.expandedRule===rule.id?'rotate-180':''}"></i>
                <span class="font-medium text-gray-800 text-sm flex-1">${rule.dimension}</span>
                <div class="flex items-center gap-2">
                  <input type="number" value="${rule.weight}" min="0" max="40" class="form-input" style="width:3.5rem;text-align:center;padding:0.25rem" onchange="DB.scoringRules.find(r=>r.id===${rule.id}).weight=parseInt(this.value)||0;render()">
                  <span class="text-xs text-gray-400">/ 分</span>
                </div>
              </div>
              ${state.expandedRule===rule.id ? `<div class="p-3 space-y-2">${rule.rules.map((r,i) => `<div class="flex items-center gap-3 p-2 bg-white rounded border border-gray-100"><span class="text-xs text-gray-600 flex-1">当 ${r.condition}</span><span class="text-sm font-bold text-blue-600">+${r.score}分</span></div>`).join("")}<button class="text-xs text-blue-600 flex items-center gap-1 mt-1"><i data-lucide="plus" class="w-3 h-3"></i> 添加规则条件</button></div>` : ''}
            </div>
          `).join("")}
        </div>
      </div>
      <div class="card p-5">
        <h3 class="font-semibold text-gray-800 text-sm mb-3">评分模拟测试</h3>
        <div class="grid-3" style="grid-template-columns: 2fr 1fr;">
          <div class="space-y-3">
            <div class="grid-2">
              <div><label class="form-label">企业名称</label><input class="form-input" value="晋江鑫达鞋业有限公司"></div>
              <div><label class="form-label">行业</label><select class="form-select"><option>跨境电商/外贸</option><option>鞋服/纺织</option><option>建材/陶瓷</option><option>教育/金融</option></select></div>
              <div><label class="form-label">员工规模</label><select class="form-select"><option>50-500人</option><option>10-50人</option><option>1-10人</option></select></div>
              <div><label class="form-label">痛点信号</label><select class="form-select"><option>在招客服/运营岗</option><option>招聘AI相关岗</option><option>近期降本增效</option><option>无明显信号</option></select></div>
              <div><label class="form-label">触达可行性</label><select class="form-select"><option>有决策人联系方式</option><option>有企业邮箱</option><option>仅有公司名</option></select></div>
              <div><label class="form-label">数字化成熟度</label><select class="form-select"><option>已使用SaaS/CRM</option><option>有官网/小程序</option><option>纯线下</option></select></div>
            </div>
            <button class="btn btn-primary btn-sm">模拟评分</button>
          </div>
          <div class="bg-blue-50 rounded-xl p-4 flex flex-col items-center justify-center">
            <p class="text-xs text-blue-600 mb-1">预测评分</p>
            <p class="text-4xl font-bold text-blue-700">88</p>
            <span class="mt-2 badge badge-green font-medium">A级</span>
            <p class="text-xs text-gray-500 mt-2 text-center">24小时内人工跟进<br>进入销售1v1池</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════
// MODULE: Outreach
// ═══════════════════════════════════════════
function renderOutreach() {
  const channels = [
    {id:"email",name:"邮件",icon:"mail",desc:"批量定制化邮件",cost:"0.02元/封",limit:"500封/天"},
    {id:"sms",name:"短信",icon:"smartphone",desc:"行业模板群发",cost:"0.05元/条",limit:"200条/天"},
    {id:"wechat",name:"企微",icon:"message-square",desc:"自动添加+群发",cost:"SCRM",limit:"50人/天"},
    {id:"call",name:"AI外呼",icon:"phone",desc:"AI语音+转人工",cost:"0.15元/分",limit:"100通/天"},
  ];
  const history = [
    {task:"B级线索-跨境电商",channel:"邮件",sent:127,open:"38%",reply:"12%",status:"已完成"},
    {task:"A级线索-产业带",channel:"企微",sent:23,open:"-",reply:"35%",status:"进行中"},
    {task:"C级月度激活",channel:"短信",sent:342,open:"-",reply:"3%",status:"已完成"},
    {task:"升舱候选-效果报告",channel:"邮件",sent:45,open:"52%",reply:"18%",status:"已完成"},
  ];
  return `
    <div class="p-6 space-y-5">
      <div><h2 class="text-xl font-bold text-gray-800">批量触达</h2><p class="text-gray-500 text-sm">多渠道自动化触达引擎</p></div>
      <div class="grid-4">
        ${channels.map(ch => `<div class="card p-3 cursor-pointer hover:shadow-sm ${state.outreachChannel===ch.id?'ring-2 ring-blue-400':''}" onclick="state.outreachChannel='${ch.id}';render()"><i data-lucide="${ch.icon}" class="w-5 h-5 mb-1.5 ${state.outreachChannel===ch.id?'text-blue-600':'text-gray-400'}"></i><p class="font-medium text-gray-800 text-sm">${ch.name}</p><p class="text-xs text-gray-500">${ch.desc}</p><div class="flex-between mt-1.5"><span class="text-xs text-gray-400">${ch.cost}</span><span class="text-xs text-gray-400">${ch.limit}</span></div></div>`).join("")}
      </div>
      <div class="card p-5 space-y-4">
        <h3 class="font-semibold text-gray-800 text-sm">创建触达任务</h3>
        <div class="grid-2">
          <div><label class="form-label">目标客户群</label><select class="form-select"><option>B级线索 - 本周新增 (127人)</option><option>A级线索 - 待跟进 (23人)</option><option>C级线索 - 月度激活 (342人)</option><option>已触达未回复 (89人)</option><option>升舱候选 (45人)</option></select></div>
          <div><label class="form-label">话术模板</label><select class="form-select"><option>跨境电商 - 冷启动邮件</option><option>鞋服产业带 - 企微开场</option><option>通用中小企业 - 短信模板</option><option>升舱候选 - 效果报告</option></select></div>
          <div><label class="form-label">发送策略</label><select class="form-select"><option>立即发送</option><option>定时 - 明天09:00</option><option>工作日早高峰 08:30</option><option>Drip序列模式</option></select></div>
          <div><label class="form-label">动态变量</label><div class="flex flex-wrap gap-1 pt-1.5">${["{公司名}","{KP姓名}","{行业}","{痛点}","{地区}"].map(v => `<span class="badge badge-blue">${v}</span>`).join("")}</div></div>
        </div>
        <div class="bg-gray-50 rounded-lg p-3">
          <p class="text-xs text-gray-500 mb-1">邮件预览</p>
          <div class="bg-white rounded border p-3">
            <p class="text-sm font-medium text-gray-800 mb-1">标题：{公司名}的客服团队还在加班到凌晨吗？</p>
            <p class="text-xs text-gray-600">{KP姓名}总您好，我们是AWB智能办公团队。注意到贵司在{行业}领域...</p>
          </div>
        </div>
        ${state.outreachRunning ? `<div class="space-y-1"><div class="flex-between text-xs"><span class="text-gray-600">发送进度</span><span class="text-blue-600 font-medium">${Math.round(state.outreachProgress)}%</span></div><div class="progress-bar"><div class="progress-fill" style="width:${Math.min(state.outreachProgress,100)}%"></div></div></div>` : ''}
        <button class="btn btn-primary btn-block" ${state.outreachRunning?'disabled':''} onclick="startOutreach()">${state.outreachRunning?'发送中...':'开始触达'}</button>
      </div>
      <div class="card p-5">
        <h3 class="font-semibold text-gray-800 text-sm mb-3">触达任务历史</h3>
        <table class="data-table"><thead><tr><th>任务</th><th class="center">渠道</th><th class="center">发送</th><th class="center">打开</th><th class="center">回复</th><th class="center">状态</th></tr></thead>
        <tbody>${history.map(r => `<tr><td class="text-gray-700">${r.task}</td><td class="center text-gray-500">${r.channel}</td><td class="center">${r.sent}</td><td class="center text-blue-600">${r.open}</td><td class="center text-green-600">${r.reply}</td><td class="center"><span class="badge ${r.status==='已完成'?'badge-green':'badge-yellow'}">${r.status}</span></td></tr>`).join("")}</tbody></table>
      </div>
    </div>
  `;
}

function startOutreach() {
  state.outreachRunning = true;
  state.outreachProgress = 0;
  render();
  const iv = setInterval(() => {
    state.outreachProgress += Math.random() * 8;
    if (state.outreachProgress >= 100) {
      state.outreachProgress = 100;
      state.outreachRunning = false;
      clearInterval(iv);
    }
    render();
  }, 300);
}

// ═══════════════════════════════════════════
// MODULE: Scripts
// ═══════════════════════════════════════════
function renderScripts() {
  const cats = [{id:"cold",name:"冷启动",c:8},{id:"pain",name:"痛点挖掘",c:6},{id:"demo",name:"产品演示",c:5},{id:"close",name:"逼单成交",c:7},{id:"upsell",name:"升舱",c:5},{id:"objection",name:"异议处理",c:8},{id:"industry",name:"产业带",c:10}];
  const scripts = DB.scripts[state.scriptCategory] || DB.scripts.cold;

  return `
    <div class="p-6 space-y-4">
      <div><h2 class="text-xl font-bold text-gray-800">话术库</h2><p class="text-gray-500 text-sm">7大场景 · 全流程话术模板</p></div>
      <div class="tab-bar">${cats.map(c => `<button class="tab-item ${state.scriptCategory===c.id?'active':''}" onclick="state.scriptCategory='${c.id}';render()">${c.name} (${c.c})</button>`).join("")}</div>
      <div class="space-y-3">
        ${scripts.map(s => `
          <div class="script-card">
            <div class="script-header flex-between">
              <div class="flex items-center gap-2"><span class="badge badge-orange">${s.ch}</span><h3 class="font-medium text-gray-800 text-sm">${s.t}</h3></div>
              <button class="text-xs text-blue-600 flex items-center gap-1"><i data-lucide="copy" class="w-3 h-3"></i> 复制</button>
            </div>
            <div class="script-body"><pre class="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">${s.c}</pre></div>
            <div class="script-footer"><p class="text-xs text-green-700"><span class="font-medium">Tips: </span>${s.tip}</p></div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════
// MODULE: SOP
// ═══════════════════════════════════════════
function renderSop() {
  const tpls = DB.sopTemplates;
  const sop = tpls[state.activeSop];
  const icons = {cold_email:"mail",wechat_add:"message-square",phone_call:"phone",upsell:"trending-up"};

  return `
    <div class="p-6 space-y-4">
      <div><h2 class="text-xl font-bold text-gray-800">SOP引擎</h2><p class="text-gray-500 text-sm">自动化工作流 · 触发条件+执行动作</p></div>
      <div class="tab-bar">${Object.entries(tpls).map(([k,v]) => `<button class="tab-item ${state.activeSop===k?'active':''}" onclick="state.activeSop='${k}';render()">${v.name}</button>`).join("")}</div>
      <div class="card p-5">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center"><i data-lucide="${icons[state.activeSop]}" class="w-5 h-5 text-blue-600"></i></div>
          <div><h3 class="font-semibold text-gray-800 text-sm">${sop.name}</h3><p class="text-xs text-gray-500">${sop.channel} · ${sop.target}</p></div>
        </div>
        <div class="space-y-2">
          ${sop.steps.map((step,i) => `
            <div class="sop-step">
              <div class="flex flex-col items-center">
                <div class="sop-marker ${step.auto?'sop-marker-auto':'sop-marker-manual'}">${step.auto?'A':'H'}</div>
                ${i < sop.steps.length-1 ? '<div class="sop-connector"></div>' : ''}
              </div>
              <div class="flex-1 bg-gray-50 rounded-lg p-3 mb-1">
                <div class="flex items-center gap-2 mb-1">
                  <span class="badge badge-gray">${step.day}</span>
                  <span class="text-sm font-medium text-gray-800">${step.action}</span>
                  <span class="badge ${step.auto?'badge-blue':'badge-orange'} ml-auto">${step.auto?'自动':'人工'}</span>
                </div>
                <p class="text-xs text-gray-500 italic">"${step.template}"</p>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="mt-3 p-3 bg-yellow-50 rounded-lg border border-yellow-100">
          <p class="text-xs text-yellow-800"><span class="font-medium">流转规则：</span>客户在任何节点回复→停止自动序列→分配销售人工跟进→钉钉通知</p>
        </div>
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════
// MODULE: Pipeline
// ═══════════════════════════════════════════
function renderPipeline() {
  const stages = [
    {n:"线索池",c:12847,auto:true},{n:"已筛选",c:5139,auto:true},{n:"触达中",c:1842,auto:true},
    {n:"有意向",c:925,auto:false},{n:"跟进中",c:234,auto:false},{n:"已成交",c:139,auto:false},{n:"已升舱",c:30,auto:false},
  ];
  const rules = [
    {trigger:"客户回复有意向",from:"自动触达",to:"销售跟进池",action:"钉钉通知+企微提醒"},
    {trigger:"Demo已演示",from:"需求绑定",to:"逼单阶段",action:"48h内必须跟进"},
    {trigger:"报价已发送",from:"成交转化",to:"等待决策",action:"3天未回复→二次跟进"},
    {trigger:"用量达80%",from:"体验版",to:"升舱候选",action:"自动推送+销售跟进"},
    {trigger:"成交满30天",from:"已成交",to:"升舱培育",action:"效果报告+升舱提案"},
  ];
  const metrics = [{l:"线索→触达",v:"60%",ok:true},{l:"触达→意向",v:"30%",ok:true},{l:"意向→成交",v:"15%",ok:true},{l:"成交→升舱",v:"21.7%",ok:true},{l:"平均转化周期",v:"12天",ok:true}];
  const sales = [{n:"张三",r:"A级攻坚",l:12,c:8},{n:"李四",r:"B级转化",l:28,c:15},{n:"王五",r:"产业带扫街",l:35,c:12},{n:"赵六",r:"升舱专岗",l:8,c:5}];

  return `
    <div class="p-6 space-y-5">
      <div><h2 class="text-xl font-bold text-gray-800">转化漏斗</h2><p class="text-gray-500 text-sm">全生命周期管理 · 半自动流转</p></div>
      <div class="card p-5">
        <div class="flex gap-2">
          ${stages.map(s => `<div class="funnel-stage"><div class="funnel-bar ${s.auto?'bg-blue-100':'bg-orange-100'}"><span class="text-sm font-bold text-gray-800">${s.c.toLocaleString()}</span></div><div class="funnel-label ${s.auto?'bg-blue-500':'bg-orange-500'}">${s.n}</div></div>`).join("")}
        </div>
      </div>
      <div class="card p-5">
        <h3 class="font-semibold text-gray-800 text-sm mb-3">半自动流转规则</h3>
        <table class="data-table"><thead><tr><th>触发条件</th><th class="center">从</th><th class="center">到</th><th>系统动作</th></tr></thead>
        <tbody>${rules.map(r => `<tr><td class="text-gray-700">${r.trigger}</td><td class="center"><span class="badge badge-gray">${r.from}</span></td><td class="center"><span class="badge badge-blue">${r.to}</span></td><td class="text-xs text-gray-500">${r.action}</td></tr>`).join("")}</tbody></table>
      </div>
      <div class="grid-2">
        <div class="card p-4">
          <h3 class="font-semibold text-gray-800 text-sm mb-3">转化效率</h3>
          <div class="space-y-2">${metrics.map(m => `<div class="flex-between"><span class="text-xs text-gray-600">${m.l}</span><div class="flex items-center gap-2"><span class="text-sm font-bold text-gray-800">${m.v}</span><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-green-500"></i></div></div>`).join("")}</div>
        </div>
        <div class="card p-4">
          <h3 class="font-semibold text-gray-800 text-sm mb-3">销售分配</h3>
          <div class="space-y-2">${sales.map(s => `<div class="flex-between p-2 bg-gray-50 rounded-lg"><div><p class="text-sm font-medium text-gray-800">${s.n}</p><p class="text-xs text-gray-500">${s.r}</p></div><div class="text-right"><p class="text-xs text-gray-400">线索${s.l} · 成交${s.c}</p><p class="text-xs font-medium text-green-600">转化率${Math.round(s.c/s.l*100)}%</p></div></div>`).join("")}</div>
        </div>
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════
// MODAL
// ═══════════════════════════════════════════
function showModal(type) {
  const overlay = document.getElementById("modal-overlay");
  if (type === "newTask") {
    overlay.innerHTML = `
      <div class="modal-content" onclick="event.stopPropagation()">
        <div class="flex-between mb-4">
          <h3 class="font-bold text-gray-800">新建采集任务</h3>
          <button class="btn-icon" onclick="hideModal()"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="space-y-3">
          <div><label class="form-label">数据源类型</label>
            <div class="grid-4">
              <button class="card p-2 text-center hover:ring-2 ring-blue-400 text-xs"><p class="font-medium text-gray-700">API接口</p><p class="text-gray-400 mt-0.5">天眼查/企查查</p></button>
              <button class="card p-2 text-center hover:ring-2 ring-blue-400 text-xs"><p class="font-medium text-gray-700">网页采集</p><p class="text-gray-400 mt-0.5">招聘/电商平台</p></button>
              <button class="card p-2 text-center hover:ring-2 ring-blue-400 text-xs"><p class="font-medium text-gray-700">名录导入</p><p class="text-gray-400 mt-0.5">展会/园区</p></button>
              <button class="card p-2 text-center hover:ring-2 ring-blue-400 text-xs"><p class="font-medium text-gray-700">社交媒体</p><p class="text-gray-400 mt-0.5">LinkedIn/脉脉</p></button>
            </div>
          </div>
          <div class="grid-2">
            <div><label class="form-label">目标行业</label><select class="form-select"><option>跨境电商/外贸</option><option>鞋服/纺织</option><option>建材/陶瓷</option><option>教育/金融</option><option>全部行业</option></select></div>
            <div><label class="form-label">目标地区</label><select class="form-select"><option>福建省（泉州/厦门/福州）</option><option>全国</option><option>自定义</option></select></div>
            <div><label class="form-label">企业规模</label><select class="form-select"><option>10-500人</option><option>50-500人（A级优先）</option><option>不限</option></select></div>
            <div><label class="form-label">执行频率</label><select class="form-select"><option>每小时</option><option>每天</option><option>每周</option><option>手动触发</option></select></div>
          </div>
          <div><label class="form-label">筛选关键词</label><input class="form-input" placeholder="客服、运营、AI、外贸、跨境电商..."></div>
          <button class="btn btn-primary btn-block" onclick="hideModal()"><i data-lucide="save" class="w-4 h-4"></i> 创建并启动</button>
        </div>
      </div>
    `;
  }
  overlay.classList.remove("hidden");
  overlay.classList.add("flex");
  overlay.onclick = hideModal;
  if (window.lucide) lucide.createIcons();
}

function hideModal() {
  const overlay = document.getElementById("modal-overlay");
  overlay.classList.add("hidden");
  overlay.classList.remove("flex");
}

// ── Init ──
document.addEventListener("DOMContentLoaded", () => {
  state.outreachChannel = "email";
  render();
});
