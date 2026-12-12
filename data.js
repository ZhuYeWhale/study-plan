window.INITIAL_DATA = {
  "schemaVersion": 1,
  "meta": {
    "title": "2027—2028 学习、考研与竞赛整体规划",
    "period": "2026-12 起，2028 年内",
    "motto": "目标可以定得很高，但每天的任务必须具体、可完成、可检验。",
    "dailyStudyHours": "8—10 小时",
    "source": "plan.md"
  },
  "strategyTiers": [
    {
      "id": "tier1",
      "name": "第一梯队：必须保证",
      "items": [
        "GPA ≥ 4.0，争取 4.5",
        "数一、408、英一建立完整知识体系",
        "英文论文按时修改、投稿",
        "2028 考研初试达到目标要求"
      ]
    },
    {
      "id": "tier2",
      "name": "第二梯队：重点冲奖",
      "items": [
        "美赛 COMAP 高等级奖项及奖学金机会",
        "蓝桥杯 Python 国一",
        "计算机设计大赛国一",
        "全国大学生数学竞赛国一",
        "丘赛计算数学方向金奖"
      ]
    },
    {
      "id": "tier3",
      "name": "第三梯队：阶段性争取",
      "items": [
        "雅思 8.5",
        "大英赛国特",
        "大创国家级"
      ]
    }
  ],
  "plans": [
    {"id":"g-gpa","kind":"goal","name":"GPA 4.5（最低 4.0）","category":"GPA","priority":"S","target":"4.5，最低≥4.0","start":"","end":"","due":"","timeNote":"全年","status":"进行中","originalStatus":"进行中","note":"按学分、难度、考试形式分配复习时间；实验课不忽视。"},
    {"id":"g-paper","kind":"goal","name":"英文论文修改与投稿","category":"科研","priority":"S","target":"完成修改并投稿","start":"2026-12","end":"2027-01","due":"","status":"进行中","originalStatus":"进行中","note":"投稿后保留回执。","important":true},
    {"id":"g-mcm","kind":"goal","name":"美赛 COMAP 奖学金机会","category":"竞赛","priority":"A","target":"高等级奖项及奖学金机会","start":"2027-01","end":"2027-01","due":"","timeNote":"具体赛程以 COMAP 通知为准","status":"准备中","originalStatus":"准备中","note":"团队最迟 2026-12-20 完成分工；至少两次完整模拟。"},
    {"id":"g-ielts","kind":"goal","name":"雅思 8.5","category":"英语","priority":"A","target":"总分 8.5","start":"2027-02","end":"2027-02","due":"","timeNote":"2 月底，具体日期以考试安排为准","status":"准备中","originalStatus":"准备中","note":"听力、写作、口语为主，阅读维持。"},
    {"id":"g-math","kind":"goal","name":"数学一 150","category":"数学","priority":"S","target":"150","start":"2026-12","end":"2027-12","due":"","status":"进行中","originalStatus":"进行中","note":"做题暴露问题 → 回看教材 → 总结方法 → 再做变式。"},
    {"id":"g-408","kind":"goal","name":"408 150","category":"408","priority":"S","target":"150","start":"2027-01","end":"2027-12","due":"","status":"未开始","originalStatus":"未开始","note":"数据结构 → 组成原理 → 操作系统 → 计算机网络。"},
    {"id":"g-eng","kind":"goal","name":"英语一 100","category":"英语","priority":"S","target":"100","start":"2027-03","end":"2027-12","due":"","status":"进行中","originalStatus":"基础较好","note":"雅思后每天 45—60 分钟，补翻译和作文。"},
    {"id":"g-pol","kind":"goal","name":"政治 90","category":"政治","priority":"S","target":"90","start":"2027-07","end":"2027-12","due":"","status":"未开始","originalStatus":"未开始","note":"2027-07 启动，选择题理解优先。"},
    {"id":"g-blue","kind":"goal","name":"蓝桥杯 Python 国一","category":"竞赛","priority":"A","target":"国一","start":"2027-04","end":"2027-06","due":"","status":"准备中","originalStatus":"已报名","note":"独立做题，不直接看 AI 代码。"},
    {"id":"g-neccs","kind":"goal","name":"大学生英语竞赛国特","category":"竞赛","priority":"B","target":"国特","start":"2027-04","end":"2027-05","due":"","status":"未开始","originalStatus":"待启动","note":"与雅思、英一训练复用。"},
    {"id":"g-qiu","kind":"goal","name":"丘赛计算数学金奖","category":"竞赛","priority":"A","target":"金奖","start":"2027-03","end":"2027-05","due":"","status":"未开始","originalStatus":"待启动","note":"高风险；基础不足时理性收缩。"},
    {"id":"g-cd","kind":"goal","name":"计算机设计大赛国一","category":"竞赛","priority":"A","target":"国一","start":"2027-03","end":"2027-08","due":"","status":"未开始","originalStatus":"待启动","note":"负责数据分析、算法、可视化等模块。"},
    {"id":"g-inno","kind":"goal","name":"大创国家级","category":"科研","priority":"A","target":"国家级","start":"2027-03","end":"","due":"","timeNote":"2027-03 起，2028 年内推进","status":"准备中","originalStatus":"待开题","note":"紫菜光照环境研究；2027-03 开题。"},
    {"id":"g-mathcomp","kind":"goal","name":"第十九届全国大学生数学竞赛国一","category":"竞赛","priority":"A","target":"国一","start":"","end":"","due":"","timeNote":"2027 年，具体以通知为准","status":"未开始","originalStatus":"待启动","note":"以非数学专业组为参考，按当届规则确认。","important":true},
    {"id":"g-kaoyan","kind":"goal","name":"2028 考研初试 490","category":"考研","priority":"S","target":"数一 150 / 英一 100 / 408 150 / 政治 90","start":"2026-12","end":"2027-12","due":"","timeNote":"初试预计 2027-12","status":"进行中","note":"2028 招生目录需在 2027 年下半年重新核对。","important":true},

    {"id":"t-gpa-final","kind":"stage","name":"GPA：当前学期期末","category":"GPA","priority":"S","start":"","end":"","due":"","timeNote":"当前学期期末，具体以校历为准","phase":"期末复习","status":"进行中","tasks":["按学分与难度分配复习时间","环境生物学、环境化学优先","闭卷课反复默写，实验课练数据处理","确认 4.5/4.0 的校内换算规则"],"acceptance":"计绩点课程完成系统复习，无因时间分配失误的科目。"},
    {"id":"t-paper","kind":"stage","name":"英文论文修改与投稿","category":"科研","priority":"S","start":"2026-12","end":"2027-01","due":"","phase":"论文投稿","status":"进行中","important":true,"tasks":["完成论文修改","统一格式与参考文献","确定投稿渠道","提交并保存回执"],"acceptance":"完成修改并投稿，保留投稿回执。"},
    {"id":"t-mcm","kind":"stage","name":"美赛准备与参赛","category":"竞赛","priority":"A","start":"2026-12","end":"2027-01","due":"","timeNote":"具体赛程以 COMAP 通知为准","phase":"美赛","status":"准备中","important":true,"tasks":["2026-12-20 前完成团队分工","补齐建模、Python、数据分析与可视化","至少两次完整模拟","完成英文论文整合"],"acceptance":"能独立完成模型、检验和英文论文。"},
    {"id":"t-ielts","kind":"stage","name":"雅思冲刺与考试","category":"英语","priority":"A","start":"2026-12","end":"2027-02","due":"","timeNote":"2 月底，具体日期以考试安排为准","phase":"雅思","status":"准备中","important":true,"tasks":["听力诊断与精听","每周 2 篇 Task 1、2 篇 Task 2","每天 15—20 分钟口语","完整套题与查漏补缺"],"acceptance":"完成全真模考并参加考试，目标 8.5。"},

    {"id":"t-math-1","kind":"stage","name":"数学一：基础补全","category":"数学","priority":"S","start":"2026-12","end":"2027-01","due":"","phase":"基础补全","status":"进行中","tasks":["高数基础题训练","查漏补缺","启动线代与概率论","记录错题原因"],"acceptance":"基础章节大部分典型题可独立完成。"},
    {"id":"t-math-2","kind":"stage","name":"数学一：基础一轮完成","category":"数学","priority":"S","start":"2027-02","end":"2027-03","due":"","phase":"基础一轮","status":"未开始","tasks":["高数、线代、概率全面推进","梳理定理公式和题型","开始综合题","整理每章知识框架"],"acceptance":"不依赖视频，能独立梳理每章知识结构。"},
    {"id":"t-math-3","kind":"stage","name":"数学一：基础强化","category":"数学","priority":"S","start":"2027-04","end":"2027-05","due":"","phase":"基础强化","status":"未开始","tasks":["分章节做题","训练计算","整理易混定理与方法","开始限时训练"],"acceptance":"基础题正确率约 90%，且非靠记答案。"},
    {"id":"t-math-4","kind":"stage","name":"数学一：强化阶段","category":"数学","priority":"S","start":"2027-06","end":"2027-08","due":"","phase":"强化","status":"未开始","tasks":["高数、线代、概率综合题","跨章节训练","定期整卷测试","错题二刷"],"acceptance":"能独立完成大部分强化题，整卷成绩持续提升。"},
    {"id":"t-math-5","kind":"stage","name":"数学一：真题阶段","category":"数学","priority":"S","start":"2027-09","end":"2027-10","due":"","phase":"真题","status":"未开始","tasks":["按年份限时做真题","整理失分","错题二刷、三刷","每周闭卷测试"],"acceptance":"真题成绩稳定提升，逐步向 140+ 靠近。"},
    {"id":"t-math-6","kind":"stage","name":"数学一：冲刺阶段","category":"数学","priority":"S","start":"2027-11","end":"2027-12","due":"","phase":"冲刺","status":"未开始","tasks":["完整模拟","高频错题回顾","计算速度与准确率","按模考调整时间分配"],"acceptance":"模考稳定向 140—150 靠近。"},

    {"id":"t-408-1","kind":"stage","name":"408：数据结构","category":"408","priority":"S","start":"2027-01","end":"2027-02","due":"","phase":"数据结构","status":"未开始","tasks":["基本概念与算法","复杂度、树、图、排序","看课程和教材后做题","不看书复述核心原理"],"acceptance":"数据结构核心概念和算法能独立解释。"},
    {"id":"t-408-2","kind":"stage","name":"408：计算机组成原理","category":"408","priority":"S","start":"2027-03","end":"2027-04","due":"","phase":"组成原理","status":"未开始","tasks":["数据表示与运算器","存储器与指令系统","CPU 与流水线","章节题与复述"],"acceptance":"组成原理核心模块能脱稿讲清。"},
    {"id":"t-408-3","kind":"stage","name":"408：操作系统","category":"408","priority":"S","start":"2027-05","end":"2027-06","due":"","phase":"操作系统","status":"未开始","tasks":["进程与线程","内存管理","文件系统","I/O 与同步互斥"],"acceptance":"进程、内存、文件、I/O 知识框架完整。"},
    {"id":"t-408-4","kind":"stage","name":"408：网络与首轮收尾","category":"408","priority":"S","start":"2027-07","end":"2027-08","due":"","phase":"网络与首轮","status":"未开始","tasks":["网络分层体系与协议","网络计算","四科查漏补缺","建立完整知识体系"],"acceptance":"四科知识点覆盖完整，核心概念能脱稿解释。"},
    {"id":"t-408-5","kind":"stage","name":"408：强化与真题","category":"408","priority":"S","start":"2027-09","end":"2027-10","due":"","phase":"强化与真题","status":"未开始","tasks":["专题训练","按年份、模块做真题","定位失分原因","梳理章节联系"],"acceptance":"主要题型独立完成，真题正确率稳定提高。"},
    {"id":"t-408-6","kind":"stage","name":"408：模拟冲刺","category":"408","priority":"S","start":"2027-11","end":"2027-12","due":"","phase":"冲刺","status":"未开始","tasks":["整卷模拟","错题回顾","记忆与计算训练","时间分配训练"],"acceptance":"限时整卷稳定，向 140—150 靠近。"},

    {"id":"t-eng1","kind":"stage","name":"英语一：真题与写作","category":"英语","priority":"S","start":"2027-03","end":"2027-12","due":"","phase":"英语一","status":"未开始","tasks":["每天 45—60 分钟","长难句与阅读逻辑","翻译与作文","真题整套训练"],"acceptance":"真题整卷稳定 90+，继续向 100 靠近。"},

    {"id":"t-pol-1","kind":"stage","name":"政治：基础启动","category":"政治","priority":"S","start":"2027-07","end":"2027-08","due":"","phase":"基础","status":"未开始","tasks":["核对考纲","基础知识","选择题入门","整理知识框架"],"acceptance":"考纲和基础概念无盲区。"},
    {"id":"t-pol-2","kind":"stage","name":"政治：框架与选择题","category":"政治","priority":"S","start":"2027-09","end":"2027-10","due":"","phase":"框架与选择题","status":"未开始","tasks":["系统学习知识框架","选择题强化","错题回顾"],"acceptance":"选择题正确率稳定提高。"},
    {"id":"t-pol-3","kind":"stage","name":"政治：冲刺背诵","category":"政治","priority":"S","start":"2027-11","end":"2027-12","due":"","phase":"冲刺","status":"未开始","tasks":["冲刺背诵","模拟卷","主观题训练","高频知识点回顾"],"acceptance":"选择题与主观题均有稳定发挥，向 90 努力。"},

    {"id":"t-mc-1","kind":"stage","name":"数学竞赛：基础衔接","category":"竞赛","priority":"A","start":"2027-01","end":"2027-03","due":"","phase":"基础","status":"未开始","tasks":["继续数一基础","高数、线代基础题","每周 3—4 小时"],"acceptance":"高数、线代基础题熟练。"},
    {"id":"t-mc-2","kind":"stage","name":"数学竞赛：专题训练","category":"竞赛","priority":"A","start":"2027-04","end":"2027-06","due":"","phase":"专题","status":"未开始","tasks":["竞赛专题训练","常见综合题","每周 3—4 小时"],"acceptance":"能处理常见综合题。"},
    {"id":"t-mc-3","kind":"stage","name":"数学竞赛：专题强化","category":"竞赛","priority":"A","start":"2027-07","end":"2027-08","due":"","phase":"强化","status":"未开始","tasks":["对应组别专题强化","历年题训练","限时训练"],"acceptance":"对应组别专题无明显短板。"},
    {"id":"t-mc-4","kind":"stage","name":"数学竞赛：真题、模拟与参赛","category":"竞赛","priority":"A","start":"2027-09","end":"2027-11","due":"","timeNote":"比赛具体日期以官方通知为准","phase":"真题与参赛","status":"未开始","important":true,"tasks":["真题与模拟","限时训练","确认报名与组别","按官方时间参赛"],"acceptance":"历年真题稳定完成，限时能完成大部分题目。"},

    {"id":"t-qiu-1","kind":"stage","name":"丘赛：基础准备","category":"竞赛","priority":"A","start":"2026-12","end":"2027-02","due":"","phase":"基础","status":"未开始","tasks":["不单独大量准备","先补数学基础","记录证明与计算薄弱点"],"acceptance":"数学分析、线代、概率基础无明显缺口。"},
    {"id":"t-qiu-2","kind":"stage","name":"丘赛：考纲与教材","category":"竞赛","priority":"A","start":"2027-03","end":"2027-04","due":"","phase":"考纲与教材","status":"未开始","tasks":["阅读当届考纲","确定知识范围","选定主教材","开始定理证明"],"acceptance":"考纲范围与主教材确定。"},
    {"id":"t-qiu-3","kind":"stage","name":"丘赛：考试节点","category":"竞赛","priority":"A","start":"2027-05","end":"2027-05","due":"","timeNote":"具体安排以当届通知为准","phase":"考试","status":"未开始","important":true,"tasks":["按考纲复习","证明与计算训练","按安排准备或参加考试"],"acceptance":"完成当届考试或明确退出决策。"},
    {"id":"t-qiu-4","kind":"stage","name":"丘赛：继续冲刺或转向考研","category":"竞赛","priority":"A","start":"2027-06","end":"2027-10","due":"","phase":"取舍","status":"未开始","tasks":["如继续：强化证明与计算","如收缩：保留错题与证明笔记","8—10 月把主要时间转回考研"],"acceptance":"不因丘赛挤占考研数学主线。"},

    {"id":"t-blue-1","kind":"stage","name":"蓝桥杯：语法与基础","category":"竞赛","priority":"A","start":"2026-12","end":"2027-01","due":"","phase":"基础","status":"准备中","tasks":["Python 语法与基本数据类型","列表、字典、字符串、函数","独立写基础程序"],"acceptance":"能独立解决常见模拟题。"},
    {"id":"t-blue-2","kind":"stage","name":"蓝桥杯：算法训练","category":"竞赛","priority":"A","start":"2027-02","end":"2027-03","due":"","phase":"算法","status":"未开始","tasks":["排序、查找、枚举、递归","DFS、BFS、动态规划、贪心","独立实现并测试边界"],"acceptance":"能独立完成中等难度题。"},
    {"id":"t-blue-3","kind":"stage","name":"蓝桥杯：省赛与国赛","category":"竞赛","priority":"A","start":"2027-04","end":"2027-06","due":"","timeNote":"省赛在 Q2，具体日期以通知为准","phase":"参赛","status":"未开始","important":true,"tasks":["历年真题","限时模拟","错题一周后重做","按赛程参赛"],"acceptance":"规定时间内完成整套题，争取省赛晋级。"},

    {"id":"t-cd-1","kind":"stage","name":"计算机设计大赛：组队与方案","category":"竞赛","priority":"A","start":"2027-03","end":"2027-04","due":"","phase":"组队与方案","status":"未开始","tasks":["完成组队","明确需求与技术方案","确定个人负责模块"],"acceptance":"团队分工和需求文档确定。"},
    {"id":"t-cd-2","kind":"stage","name":"计算机设计大赛：开发与文档","category":"竞赛","priority":"A","start":"2027-05","end":"2027-06","due":"","phase":"开发与文档","status":"未开始","tasks":["开发核心功能","准备真实测试数据","完成作品文档","模块联调"],"acceptance":"核心功能可演示，文档完整。"},
    {"id":"t-cd-3","kind":"stage","name":"计算机设计大赛：国赛修改与答辩","category":"竞赛","priority":"A","start":"2027-07","end":"2027-08","due":"","phase":"国赛","status":"未开始","important":true,"tasks":["按赛程修改作品","补充测试与文档","准备答辩","与队友联调"],"acceptance":"完成国赛阶段提交与答辩。"},

    {"id":"t-inno-1","kind":"stage","name":"大创：前期准备","category":"科研","priority":"A","start":"2027-01","end":"2027-02","due":"","phase":"前期准备","status":"未开始","tasks":["紫菜养殖文献检索","光照强度、周期、光质概念","技术路线调研","变量与数据可行性"],"acceptance":"形成前期调研清单。"},
    {"id":"t-inno-2","kind":"stage","name":"大创：开题","category":"科研","priority":"A","start":"2027-03","end":"2027-03","due":"","phase":"开题","status":"未开始","important":true,"tasks":["明确研究问题","完成文献综述","确定研究目标","确定技术路线"],"acceptance":"开题材料完整。"},
    {"id":"t-inno-3","kind":"stage","name":"大创：研究实施与中期","category":"科研","priority":"A","start":"2027-04","end":"2027-09","due":"","phase":"实施与中期","status":"未开始","tasks":["数据采集与处理","环境因子分析","模型构建与验证","阶段成果展示"],"acceptance":"有可展示的中期成果。"},
    {"id":"t-inno-4","kind":"stage","name":"大创：结题","category":"科研","priority":"A","start":"2027-10","end":"2028-06","due":"","phase":"结题","status":"未开始","tasks":["补齐数据与实验","完善平台与模型","撰写结题报告","整理成果材料"],"acceptance":"数据、模型、平台、报告相互支撑。"},

    {"id":"t-neccs","kind":"stage","name":"大英赛：专项准备与参赛","category":"竞赛","priority":"B","start":"2027-03","end":"2027-04","due":"","phase":"大英赛","status":"未开始","important":true,"tasks":["完形填空专项","翻译每周练习","写作与雅思复用","听力与雅思复用"],"acceptance":"初赛模拟达到高分段，无明显短板。"},

    {"id":"t-kaoyan-reg","kind":"stage","name":"考研报名与网上确认","category":"考研","priority":"S","start":"2027-10","end":"2027-10","due":"","timeNote":"以教育部和报考点公告为准","phase":"报名","status":"未开始","important":true,"tasks":["核对招生目录与考试科目","完成网上报名","完成网上确认"],"acceptance":"报名信息确认无误。"},
    {"id":"t-kaoyan-exam","kind":"stage","name":"2028 届考研初试","category":"考研","priority":"S","start":"2027-12","end":"2027-12","due":"","timeNote":"预计 2027-12，具体以教育部公告为准","phase":"初试","status":"未开始","important":true,"tasks":["按考试日程模考","确认证件与考点","参加初试"],"acceptance":"完成初试，无流程性失误。"},

    {"id":"t-2028-q1","kind":"stage","name":"2028 Q1：复试准备","category":"考研","priority":"S","start":"2028-01","end":"2028-03","due":"","phase":"复试","status":"未开始","important":true,"tasks":["查询初试成绩","分析复试要求","专业课与英语口语","个人陈述与科研经历","复试或调剂程序"],"acceptance":"复试材料齐备并按通知参加。"},
    {"id":"t-2028-q2","kind":"stage","name":"2028 Q2：毕业与结题","category":"其他","priority":"A","start":"2028-04","end":"2028-06","due":"","phase":"毕业与结题","status":"未开始","tasks":["确认录取结果","毕业论文或设计","大创结题准备","整理成果、代码与文档"],"acceptance":"毕业与结题材料完整。"},
    {"id":"t-2028-q3","kind":"stage","name":"2028 Q3：研0准备","category":"其他","priority":"A","start":"2028-07","end":"2028-09","due":"","phase":"研0准备","status":"未开始","tasks":["补充 Python、数据结构、机器学习","线代与概率进阶","了解导师与研究方向","科研阅读训练"],"acceptance":"形成研0学习清单并开始执行。"},
    {"id":"t-2028-q4","kind":"stage","name":"2028 Q4：本科收尾与研究转型","category":"其他","priority":"B","start":"2028-10","end":"2028-12","due":"","phase":"收尾与转型","status":"未开始","tasks":["完成本科毕业手续","研究生阶段学习准备","确定研究兴趣","转向研究型学习"],"acceptance":"完成本科收尾，明确研究起点。"}
  ],
  "memos": [
    {
      "year": 2027,
      "quarter": 1,
      "items": [
        {"id":"m27q1-1","text":"完成英文论文修改及投稿","done":false},
        {"id":"m27q1-2","text":"完成美赛，争取 COMAP 高等级奖项及奖学金机会","done":false},
        {"id":"m27q1-3","text":"完成 2 月底雅思考试，冲击 8.5","done":false},
        {"id":"m27q1-4","text":"数学一基础继续推进","done":false},
        {"id":"m27q1-5","text":"408 数据结构开始系统学习","done":false},
        {"id":"m27q1-6","text":"完成大创开题","done":false},
        {"id":"m27q1-7","text":"完成计算机设计大赛组队与项目方案","done":false},
        {"id":"m27q1-8","text":"开始丘赛应用与计算数学方向考纲准备","done":false}
      ]
    },
    {
      "year": 2027,
      "quarter": 2,
      "items": [
        {"id":"m27q2-1","text":"蓝桥杯 Python 省赛，争取晋级国赛","done":false},
        {"id":"m27q2-2","text":"大英赛，冲击国特","done":false},
        {"id":"m27q2-3","text":"关注第十九届全国大学生数学竞赛通知及报名","done":false},
        {"id":"m27q2-4","text":"丘赛计算数学方向，冲击金奖","done":false},
        {"id":"m27q2-5","text":"计算机设计大赛完成核心作品","done":false},
        {"id":"m27q2-6","text":"大创完成阶段性研究任务","done":false},
        {"id":"m27q2-7","text":"数一基础一轮基本完成","done":false},
        {"id":"m27q2-8","text":"408 四门课程持续推进","done":false},
        {"id":"m27q2-9","text":"开始英语一真题训练","done":false}
      ]
    },
    {
      "year": 2027,
      "quarter": 3,
      "items": [
        {"id":"m27q3-1","text":"数一强化","done":false},
        {"id":"m27q3-2","text":"408 四科强化","done":false},
        {"id":"m27q3-3","text":"英语一真题训练","done":false},
        {"id":"m27q3-4","text":"政治开始系统学习","done":false},
        {"id":"m27q3-5","text":"大创完成必要的中期工作","done":false},
        {"id":"m27q3-6","text":"计算机设计大赛完成必要的国赛阶段任务","done":false},
        {"id":"m27q3-7","text":"整理竞赛成果和科研材料","done":false},
        {"id":"m27q3-8","text":"核对清华 2028 招生目录、考试科目及要求","done":false}
      ]
    },
    {
      "year": 2027,
      "quarter": 4,
      "items": [
        {"id":"m27q4-1","text":"数一真题与模拟","done":false},
        {"id":"m27q4-2","text":"408 真题与模拟","done":false},
        {"id":"m27q4-3","text":"英语一真题与作文","done":false},
        {"id":"m27q4-4","text":"政治冲刺背诵","done":false},
        {"id":"m27q4-5","text":"参加第十九届全国大学生数学竞赛（日期以通知为准）","done":false},
        {"id":"m27q4-6","text":"完成考研报名、网上确认等事项","done":false},
        {"id":"m27q4-7","text":"参加 2028 届研究生招生考试初试","done":false}
      ]
    },
    {
      "year": 2028,
      "quarter": 1,
      "items": [
        {"id":"m28q1-1","text":"查询初试成绩","done":false},
        {"id":"m28q1-2","text":"分析目标院校复试要求","done":false},
        {"id":"m28q1-3","text":"准备专业课复试","done":false},
        {"id":"m28q1-4","text":"准备英语口语和专业英语","done":false},
        {"id":"m28q1-5","text":"准备个人陈述、科研经历和项目介绍","done":false},
        {"id":"m28q1-6","text":"完成复试、调剂等必要程序（视初试情况）","done":false},
        {"id":"m28q1-7","text":"继续推进大创必要工作","done":false}
      ]
    },
    {
      "year": 2028,
      "quarter": 2,
      "items": [
        {"id":"m28q2-1","text":"确认录取结果","done":false},
        {"id":"m28q2-2","text":"完成本科毕业论文或毕业设计","done":false},
        {"id":"m28q2-3","text":"完成大创结题准备","done":false},
        {"id":"m28q2-4","text":"整理科研成果、代码、论文和项目文档","done":false},
        {"id":"m28q2-5","text":"补充人工智能、机器学习基础","done":false}
      ]
    },
    {
      "year": 2028,
      "quarter": 3,
      "items": [
        {"id":"m28q3-1","text":"完成本科阶段剩余学业任务","done":false},
        {"id":"m28q3-2","text":"补充 Python、数据结构、机器学习基础","done":false},
        {"id":"m28q3-3","text":"学习线性代数、概率统计进阶内容","done":false},
        {"id":"m28q3-4","text":"了解目标研究方向和导师研究成果","done":false},
        {"id":"m28q3-5","text":"准备研究生阶段科研阅读能力","done":false}
      ]
    },
    {
      "year": 2028,
      "quarter": 4,
      "items": [
        {"id":"m28q4-1","text":"完成本科毕业相关手续","done":false},
        {"id":"m28q4-2","text":"进入研究生阶段学习准备","done":false},
        {"id":"m28q4-3","text":"建立自己的研究兴趣方向","done":false},
        {"id":"m28q4-4","text":"逐步从本科竞赛型学习转向研究型学习","done":false}
      ]
    }
  ],
  "budgets": [
    {
      "id": "b-2027h1",
      "title": "2027 上半年 · 考研基础＋竞赛冲刺",
      "type": "weekly",
      "unit": "小时/周",
      "note": "普通周约 55—60 小时；美赛、雅思、竞赛周动态调整。",
      "rows": [
        {"id":"math","name":"数学一","hours":17},
        {"id":"cs408","name":"408","hours":12},
        {"id":"english","name":"英语","hours":7},
        {"id":"competition","name":"美赛、蓝桥、数竞","hours":13},
        {"id":"research","name":"大创、计算机设计","hours":5},
        {"id":"other","name":"其他复习","hours":3}
      ]
    },
    {
      "id": "b-2027h2",
      "title": "2027 下半年 · 考研绝对主线",
      "type": "weekly",
      "unit": "小时/周",
      "note": "竞赛不再作为主要任务；如投入，先评估对考研的价值。",
      "rows": [
        {"id":"math","name":"数学一","hours":23},
        {"id":"cs408","name":"408","hours":20},
        {"id":"english","name":"英语一","hours":7},
        {"id":"politics","name":"政治","hours":7},
        {"id":"review","name":"错题与模拟","hours":3}
      ]
    },
    {
      "id": "b-2027dec",
      "title": "2027 年 12 月 · 冲刺",
      "type": "daily",
      "unit": "小时/天",
      "note": "原计划为区间，初始化为可编辑数值；可按模考调整。",
      "rows": [
        {"id":"math","name":"数学一","hours":3.5,"source":"3—4 小时"},
        {"id":"cs408","name":"408","hours":3},
        {"id":"english","name":"英语一","hours":1},
        {"id":"politics","name":"政治","hours":1.5,"source":"1.5—2 小时"}
      ]
    }
  ],
  "dayTemplates": [
    {
      "id": "d-normal",
      "title": "普通考研学习日",
      "note": "强化期参考模板；有固定安排时减少学习时长，不压缩睡眠。",
      "rows": [
        {"time":"07:00—07:30","task":"起床、早餐"},
        {"time":"07:30—09:30","task":"数一深度学习"},
        {"time":"09:45—11:45","task":"408 课程学习"},
        {"time":"11:45—13:30","task":"午餐、午休"},
        {"time":"13:30—15:30","task":"数一习题、错题"},
        {"time":"15:45—17:15","task":"408 习题"},
        {"time":"17:15—18:30","task":"晚餐、休息"},
        {"time":"18:30—19:30","task":"英语一"},
        {"time":"19:40—21:10","task":"政治／专项竞赛／弱项补充"},
        {"time":"21:10—21:30","task":"每日复盘"},
        {"time":"22:30 左右","task":"睡觉"}
      ]
    }
  ],
  "reviewFields": {
    "daily": [
      {"key":"totalHours","label":"今日自主学习总时长","type":"number","unit":"小时"},
      {"key":"mathHours","label":"数学一","type":"number","unit":"小时"},
      {"key":"cs408Hours","label":"408","type":"number","unit":"小时"},
      {"key":"englishHours","label":"英语","type":"number","unit":"小时"},
      {"key":"politicsHours","label":"政治","type":"number","unit":"小时"},
      {"key":"competitionHours","label":"竞赛/科研","type":"number","unit":"小时"},
      {"key":"otherHours","label":"其他","type":"number","unit":"小时"},
      {"key":"completion","label":"今日计划完成率","type":"number","unit":"%"},
      {"key":"newMistakes","label":"新增错题或知识点","type":"textarea"},
      {"key":"unmastered","label":"未掌握章节","type":"textarea"},
      {"key":"keyTasks","label":"今天完成的关键任务","type":"textarea"},
      {"key":"nextThree","label":"下周需要解决的三个核心问题","type":"textarea"},
      {"key":"notes","label":"自由备注","type":"textarea"}
    ],
    "weekly": [
      {"key":"completion","label":"本周计划完成率","type":"number","unit":"%"},
      {"key":"mathProgress","label":"数学一新增知识点和错题数量","type":"textarea"},
      {"key":"cs408Progress","label":"408 已掌握和未掌握章节","type":"textarea"},
      {"key":"englishProgress","label":"英语听力、阅读、写作、口语训练情况","type":"textarea"},
      {"key":"nextThree","label":"下周最需要解决的三个问题","type":"textarea"}
    ]
  },
  "checkins": [],
  "weeklyReviews": []
}
;
