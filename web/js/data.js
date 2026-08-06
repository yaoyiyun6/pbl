/** 全重实验室项目式学习 - 课程与留言数据 */

const COURSES = [
  {
    id: 'moon-base',
    title: '月球基地建设',
    subtitle: '从地球到月球的可持续生存探索',
    cover: '🌙',
    tags: ['航天', '工程', 'STEM'],
    grades: '小学高年级 · 初中',
    duration: '12 课时（每课时 90 分钟）',
    summary: '以未来月球殖民为背景，学生将扮演航天工程师，设计并搭建可自给自足的月球基地模型，探索能源、水循环与生命支持系统。',
    objectives: [
      '理解月球环境特点及对人类生存的限制',
      '掌握基础的结构设计与材料选择方法',
      '学会运用科学方法进行假设、实验与迭代',
      '培养团队协作与工程文档撰写能力'
    ],
    schedule: [
      { week: 1, title: '认识月球', content: '月球环境分析、基地需求调研、小组组建' },
      { week: 2, title: '选址与规划', content: '基地布局设计、功能分区、比例模型草图' },
      { week: 3, title: '能源系统', content: '太阳能/核能方案对比、电路搭建实验' },
      { week: 4, title: '生命支持', content: '水循环、氧气供应、温室种植模块' },
      { week: 5, title: '结构建造', content: '3D 打印/积木搭建、抗压测试' },
      { week: 6, title: '展示答辩', content: '基地模型展示、方案汇报与互评' }
    ],
    materials: [
      { name: '月球环境资料包', qty: '1 套/组', note: '含地形图、温度数据' },
      { name: '3D 打印月球基地组件', qty: '1 套/组', note: '可替换为积木套件' },
      { name: '太阳能板实验套件', qty: '1 套/组', note: '5V 微型板' },
      { name: '水循环演示装置', qty: '1 套/组', note: '含水泵与过滤材料' },
      { name: '工程记录本', qty: '1 本/人', note: '过程记录与反思' },
      { name: 'A1 展示板', qty: '1 块/组', note: '汇报展示用' }
    ],
    studentSpace: {
      groups: [
        { name: '探索者小队', members: ['张明', '李华', '王芳'], roles: ['结构工程师', '能源专员', '生命科学家'] },
        { name: '星尘小组', members: ['陈杰', '刘洋', '赵雪'], roles: ['项目经理', '通信官', '记录员'] }
      ],
      milestones: [
        { date: '2026-03-01', title: '项目启动', status: 'done', desc: '完成小组分工与月球调研报告' },
        { date: '2026-03-08', title: '方案设计', status: 'done', desc: '提交基地布局草图与能源方案' },
        { date: '2026-03-15', title: '原型搭建', status: 'active', desc: '正在搭建基地核心模块' },
        { date: '2026-03-22', title: '测试优化', status: 'pending', desc: '抗压与能源效率测试' },
        { date: '2026-03-29', title: '成果展示', status: 'pending', desc: '班级答辩与互评' }
      ],
      records: [
        { date: '2026-03-10', author: '张明', content: '完成了能源模块的电路连接，太阳能板输出稳定在 4.8V。' },
        { date: '2026-03-11', author: '王芳', content: '水循环装置第一次测试成功，收集效率约 60%，需优化过滤层。' },
        { date: '2026-03-12', author: '李华', content: '基地主体结构搭建完成，下一步进行抗压测试。' }
      ]
    },
    teacherResources: {
      lessonPlans: [
        { title: '第1课：月球环境与基地需求', format: 'PDF', size: '2.4 MB' },
        { title: '第2课：基地选址与功能分区', format: 'PDF', size: '3.1 MB' },
        { title: '第3课：能源系统设计', format: 'PPT', size: '8.5 MB' },
        { title: '第4课：生命支持系统', format: 'PDF', size: '2.8 MB' },
        { title: '第5-6课：建造与展示指导', format: 'PDF', size: '4.2 MB' }
      ],
      equipment: [
        { name: '3D 打印机', qty: '2 台', status: '可用' },
        { name: '太阳能实验箱', qty: '6 套', status: '可用' },
        { name: '水循环演示台', qty: '4 套', status: '可用' },
        { name: '数字显微镜', qty: '2 台', status: '可用' },
        { name: '测量工具套装', qty: '6 套', status: '可用' }
      ],
      rubrics: [
        { title: '工程设计评价量表', desc: '结构合理性、创新性、可行性' },
        { title: '团队协作评价量表', desc: '分工、沟通、贡献度' },
        { title: '展示答辩评价量表', desc: '表达、应答、视觉呈现' }
      ]
    }
  },
  {
    id: 'drone-rescue',
    title: '模拟导航无人机救援',
    subtitle: '编程控制无人机完成搜救任务',
    cover: '🚁',
    tags: ['编程', '无人机', '人工智能'],
    grades: '初中 · 高中',
    duration: '16 课时（每课时 90 分钟）',
    summary: '在模拟灾害场景中，学生通过编程控制无人机完成目标搜索、路径规划与物资投送，体验真实救援任务的全流程。',
    objectives: [
      '掌握无人机基本飞行原理与安全规范',
      '学会使用图形化/代码进行路径规划',
      '理解 GPS 导航与视觉识别基础概念',
      '在团队协作中完成复杂任务分解与执行'
    ],
    schedule: [
      { week: 1, title: '无人机入门', content: '飞行原理、安全规范、模拟器操作' },
      { week: 2, title: '基础飞行', content: '起飞降落、悬停、简单航线' },
      { week: 3, title: '编程控制', content: 'Blockly/Python 编程入门' },
      { week: 4, title: '路径规划', content: 'A* 算法初识、航点设置' },
      { week: 5, title: '视觉识别', content: '目标检测、颜色识别实验' },
      { week: 6, title: '任务模拟', content: '搜救场景综合演练' },
      { week: 7, title: '优化调试', content: '故障排查、性能优化' },
      { week: 8, title: '救援竞赛', content: '计时挑战赛、成果汇报' }
    ],
    materials: [
      { name: '教育编程无人机', qty: '1 台/组', note: '含保护罩' },
      { name: '模拟飞行软件', qty: '站点授权', note: 'Pre-flight 模拟器' },
      { name: '搜救目标标识物', qty: '1 套', note: '彩色靶标、模拟伤员' },
      { name: '编程平板', qty: '1 台/组', note: '预装 Blockly IDE' },
      { name: '场地锥桶与赛道', qty: '1 套', note: '室内飞行区布置' },
      { name: '任务记录表', qty: '1 本/组', note: '飞行日志' }
    ],
    studentSpace: {
      groups: [
        { name: '飞鹰队', members: ['周航', '吴迪', '郑琳', '孙浩'], roles: ['飞手', '程序员', '导航员', '安全员'] },
        { name: '雷霆组', members: ['钱进', '冯晓', '褚强'], roles: ['队长/飞手', '程序员', '观察员'] }
      ],
      milestones: [
        { date: '2026-03-02', title: '模拟器训练', status: 'done', desc: '全员通过基础飞行考核' },
        { date: '2026-03-09', title: '编程航点', status: 'done', desc: '完成首个自动航线' },
        { date: '2026-03-16', title: '目标识别', status: 'active', desc: '调试视觉识别模块' },
        { date: '2026-03-23', title: '综合演练', status: 'pending', desc: '完整搜救流程模拟' },
        { date: '2026-03-30', title: '救援竞赛', status: 'pending', desc: '正式比赛日' }
      ],
      records: [
        { date: '2026-03-13', author: '周航', content: '首次完成自动起降，航线偏差控制在 0.5m 以内。' },
        { date: '2026-03-14', author: '吴迪', content: '视觉识别代码 v2 上线，红色目标检出率 85%。' },
        { date: '2026-03-15', author: '郑琳', content: '绘制了搜救区域地图，标注了 3 个高风险障碍区。' }
      ]
    },
    teacherResources: {
      lessonPlans: [
        { title: '第1-2课：无人机基础与安全', format: 'PDF', size: '5.6 MB' },
        { title: '第3-4课：编程与路径规划', format: 'PPT', size: '12.3 MB' },
        { title: '第5课：视觉识别实验', format: 'PDF', size: '3.4 MB' },
        { title: '第6-8课：任务演练与竞赛', format: 'PDF', size: '6.1 MB' }
      ],
      equipment: [
        { name: '编程无人机 Tello EDU', qty: '8 台', status: '可用' },
        { name: '飞行模拟工作站', qty: '4 台', status: '可用' },
        { name: '室内飞行网罩', qty: '1 套', status: '可用' },
        { name: '备用螺旋桨', qty: '20 对', status: '可用' },
        { name: '充电管家', qty: '2 台', status: '可用' }
      ],
      rubrics: [
        { title: '飞行技能评价量表', desc: '稳定性、精准度、安全性' },
        { title: '编程能力评价量表', desc: '逻辑、效率、调试' },
        { title: '任务完成评价量表', desc: '时间、准确率、团队协作' }
      ]
    }
  },
  {
    id: 'smart-greenhouse',
    title: '智能温室物联网',
    subtitle: '搭建会思考的植物生长系统',
    cover: '🌱',
    tags: ['物联网', '传感器', '数据分析'],
    grades: '小学 · 初中',
    duration: '10 课时（每课时 90 分钟）',
    summary: '学生将搭建微型智能温室，通过传感器监测温湿度、光照，并自动控制灌溉与通风，探索物联网在农业中的应用。',
    objectives: [
      '了解植物生长所需的环境条件',
      '认识常见传感器及其工作原理',
      '体验数据采集、上传与可视化过程',
      '设计并实现简单的自动化控制逻辑'
    ],
    schedule: [
      { week: 1, title: '植物与物联网', content: '温室概念、传感器初识' },
      { week: 2, title: '硬件搭建', content: 'Micro:bit/Arduino 入门、接线' },
      { week: 3, title: '数据采集', content: '温湿度、光照传感器编程' },
      { week: 4, title: '数据可视化', content: '图表展示、阈值设定' },
      { week: 5, title: '自动灌溉', content: '水泵控制、定时逻辑' },
      { week: 6, title: '项目展示', content: '温室演示、数据报告' }
    ],
    materials: [
      { name: 'Micro:bit 开发板', qty: '1 块/组', note: '或 Arduino Uno' },
      { name: '温湿度传感器 DHT11', qty: '1 个/组', note: '' },
      { name: '光照传感器', qty: '1 个/组', note: '' },
      { name: '微型水泵模块', qty: '1 个/组', note: '5V 潜水泵' },
      { name: '透明温室箱体', qty: '1 个/组', note: '30×20×20 cm' },
      { name: '盆栽 seedlings', qty: '2 株/组', note: '绿豆或生菜' }
    ],
    studentSpace: {
      groups: [
        { name: '绿芽小队', members: ['林小雨', '黄思远', '徐佳怡'], roles: ['硬件工程师', '数据分析师', '植物观察员'] },
        { name: '物联先锋', members: ['何子轩', '马悦', '罗丹'], roles: ['程序员', '记录员', '展示设计'] }
      ],
      milestones: [
        { date: '2026-03-03', title: '硬件连接', status: 'done', desc: '传感器与开发板连接完成' },
        { date: '2026-03-10', title: '数据采集', status: 'done', desc: '实现温湿度实时读取' },
        { date: '2026-03-17', title: '自动控制', status: 'active', desc: '编写灌溉触发逻辑' },
        { date: '2026-03-24', title: '项目展示', status: 'pending', desc: '温室演示与报告' }
      ],
      records: [
        { date: '2026-03-11', author: '林小雨', content: 'DHT11 读数稳定，室内温度 24°C，湿度 65%。' },
        { date: '2026-03-12', author: '黄思远', content: '绘制了 7 天温湿度折线图，发现下午 2 点温度最高。' },
        { date: '2026-03-13', author: '徐佳怡', content: '绿豆发芽了！第 3 天，芽高约 1.5cm。' }
      ]
    },
    teacherResources: {
      lessonPlans: [
        { title: '第1课：智能温室入门', format: 'PDF', size: '2.1 MB' },
        { title: '第2-3课：硬件与传感器', format: 'PPT', size: '9.8 MB' },
        { title: '第4课：数据可视化', format: 'PDF', size: '2.5 MB' },
        { title: '第5-6课：自动控制与展示', format: 'PDF', size: '3.7 MB' }
      ],
      equipment: [
        { name: 'Micro:bit 套件', qty: '10 套', status: '可用' },
        { name: '传感器扩展包', qty: '10 套', status: '可用' },
        { name: '笔记本/平板', qty: '10 台', status: '可用' },
        { name: '温室展示架', qty: '2 个', status: '可用' }
      ],
      rubrics: [
        { title: '硬件搭建评价量表', desc: '连接正确性、稳定性' },
        { title: '编程逻辑评价量表', desc: '功能实现、代码规范' },
        { title: '项目报告评价量表', desc: '数据呈现、分析深度' }
      ]
    }
  }
];

const DEFAULT_MESSAGES = [
  { id: 1, author: '王老师', role: '教师', avatar: '👩‍🏫', time: '2026-03-10 14:30', content: '各位同学，月球基地项目第 3 周的材料已放到实验室储物柜，请各组派代表领取。', likes: 12 },
  { id: 2, author: '张明', role: '学生', avatar: '👨‍🎓', time: '2026-03-11 09:15', content: '请问无人机救援项目的模拟器软件在哪里下载？教程里的链接打不开了。', likes: 5 },
  { id: 3, author: '李教练', role: '教师', avatar: '👨‍🏫', time: '2026-03-11 10:00', content: '链接已更新，请查看教师资源区的「模拟器安装指南」。有问题随时留言。', likes: 8 },
  { id: 4, author: '林小雨', role: '学生', avatar: '👩‍🎓', time: '2026-03-12 16:45', content: '智能温室项目太有趣了！我们的绿豆今天发芽了，特别有成就感 🌱', likes: 23 },
  { id: 5, author: '实验室管理员', role: '管理员', avatar: '🔧', time: '2026-03-13 08:00', content: '本周六实验室开放日，欢迎各项目组来调试设备。时间：9:00-17:00。', likes: 15 }
];

function getCourseById(id) {
  return COURSES.find(c => c.id === id);
}

function getMessages() {
  const stored = localStorage.getItem('pbl_messages');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [...DEFAULT_MESSAGES];
    }
  }
  return [...DEFAULT_MESSAGES];
}

function saveMessages(messages) {
  localStorage.setItem('pbl_messages', JSON.stringify(messages));
}

function addMessage(msg) {
  const messages = getMessages();
  const newMsg = {
    id: Date.now(),
    author: msg.author || '访客',
    role: msg.role || '访客',
    avatar: msg.avatar || '💬',
    time: new Date().toLocaleString('zh-CN'),
    content: msg.content,
    likes: 0
  };
  messages.unshift(newMsg);
  saveMessages(messages);
  return newMsg;
}

function likeMessage(id) {
  const messages = getMessages();
  const msg = messages.find(m => m.id === id);
  if (msg) {
    msg.likes = (msg.likes || 0) + 1;
    saveMessages(messages);
  }
  return msg;
}
