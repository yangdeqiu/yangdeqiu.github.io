/* ==========================================================================
   Yang Deqiu (杨德秋) - Ubuntu 22.04 GNOME Desktop Portfolio
   Bilingual (ZH / EN) Interactive Desktop + Window Manager + Terminal
   ========================================================================== */

let currentLang = 'zh';
let currentWallpaper = 'wall-1';
let zCounter = 100;
let activeProjectFilter = 'all';
const openWindows = new Map();
const terminalHistory = [];
let historyIndex = -1;

const I18N = {
  zh: {
    activities: '活动',
    sys_lang: '🌐 语言 / Language',
    sys_wallpaper: '🖼️ 更换壁纸 / Settings',
    sys_print: '🖨️ 打印简历 / Export PDF',
    sys_about: '👤 关于杨德秋 / About',
    app_about: '关于杨德秋',
    app_terminal: '终端 Terminal',
    app_settings: '系统设置',
    app_trash: '回收站',
    app_blog: '博客园主页',
    show_apps: '显示应用程序',
    icon_about: '关于杨德秋',
    icon_exp: '工作履历',
    icon_projects: '核心项目',
    icon_skills: '技术栈',
    icon_contact: '联系我',
    icon_blog: '博客园',
    tab_about: '个人简介',
    tab_exp: '履历与学历',
    tab_skills: '技术全景',
    tab_projects: '核心项目',
    tab_contact: '联系方式',
    win_about: '关于杨德秋',
    win_experience: '工作履历与学历',
    win_projects: '核心项目与技术攻坚 (9)',
    win_skills: '技术全景矩阵',
    win_contact: '联系方式 & 面试邀约',
    win_terminal: 'ydq@ubuntu: ~',
    win_settings: '系统设置 - 外观与壁纸',
    win_chrome: 'Google Chrome',
    win_vscode: 'Visual Studio Code - resume-workspace',
    win_trash: '回收站',
    copied: '已复制到剪贴板：',
    search_placeholder: '输入关键词搜索应用 (如 terminal, projects, vscode)...',
    trash_empty: '回收站为空',
    trash_hint: '这里没有已删除的文件。所有 8 年架构经验与核心项目均安全保存在生产环境中。',
    restore: '全部恢复',
    empty_trash: '清空回收站'
  },
  en: {
    activities: 'Activities',
    sys_lang: '🌐 Language / 语言',
    sys_wallpaper: '🖼️ Wallpaper & Settings',
    sys_print: '🖨️ Print / Export PDF',
    sys_about: '👤 About Yang Deqiu',
    app_about: 'About Deqiu',
    app_terminal: 'Terminal',
    app_settings: 'Settings',
    app_trash: 'Trash',
    app_blog: 'Cnblogs Blog',
    show_apps: 'Show Applications',
    icon_about: 'About Deqiu',
    icon_exp: 'Experience',
    icon_projects: 'Projects',
    icon_skills: 'Skills',
    icon_contact: 'Contact Me',
    icon_blog: 'Blog',
    tab_about: 'About Me',
    tab_exp: 'Experience & Edu',
    tab_skills: 'Skills',
    tab_projects: 'Projects',
    tab_contact: 'Contact',
    win_about: 'About Yang Deqiu',
    win_experience: 'Experience & Education',
    win_projects: 'Core Projects (9)',
    win_skills: 'Technical Skills',
    win_contact: 'Contact & Availability',
    win_terminal: 'ydq@ubuntu: ~',
    win_settings: 'Settings - Appearance',
    win_chrome: 'Google Chrome',
    win_vscode: 'Visual Studio Code - resume-workspace',
    win_trash: 'Trash',
    copied: 'Copied to clipboard: ',
    search_placeholder: 'Type to search apps (e.g. terminal, projects, vscode)...',
    trash_empty: 'Trash is Empty',
    trash_hint: 'No deleted items. All 8+ years of architecture & engineering work are safely deployed.',
    restore: 'Restore',
    empty_trash: 'Empty'
  }
};

const RESUME_DATA = {
  profile: {
    name: { zh: '杨德秋', en: 'Yang Deqiu (杨德秋)' },
    role: {
      zh: '8年高级 Java 工程师 · 开发组长 · 架构攻坚',
      en: 'Senior Java Architect & Tech Lead (8+ Years Experience)'
    },
    badges: {
      zh: ['🏆 大汉三通 · 年度技术尖兵', '🎓 重庆师范大学 · GIS 统招本科', '📍 重庆 / 成都 · 随时到岗'],
      en: ['🏆 Annual Tech Pioneer @ Dahan', '🎓 B.S. GIS · Chongqing Normal Univ.', '📍 Chongqing / Chengdu · Immediate']
    },
    bullets: {
      zh: [
        '8 年 Java 后端架构与技术攻坚实战，具备研发小组带队交付经验，荣获大汉三通【年度技术尖兵】称号。',
        '深耕高并发通信 SaaS 平台（Apache Mina / Kafka / 单表亿级 MySQL）、分布式微服务改造及自研多数据源分片采集 SDK。',
        '积极拥抱 AI Native 工程化落地，基于 Spring AI、LangChain4j、RAG 与 DeepSeek / Qwen 构建企业级 Agent 与 Chatbot。'
      ],
      en: [
        '8+ years of Java backend architecture and tech leadership experience; awarded Annual Tech Pioneer at Dahan Telecom.',
        'Specialized in high-concurrency messaging SaaS (Apache Mina, Kafka, 100M+ row MySQL tuning), microservices migration, and custom sharding data-collection SDKs.',
        'Hands-on AI Native engineering with Spring AI, LangChain4j, RAG, and DeepSeek / Qwen for enterprise chatbots and agent workflows.'
      ]
    }
  },
  education: {
    school: { zh: '重庆师范大学', en: 'Chongqing Normal University' },
    degree: { zh: '统招本科 · 地理信息系统 (GIS)', en: 'B.S. in Geographic Information System (GIS)' },
    certs: { zh: 'CET-4 大学英语四级 · 计算机二级 (C语言)', en: 'CET-4 English · National Computer Rank 2 (C)' }
  },
  experience: [
    {
      period: '2025.10 - 2026.02',
      company: { zh: '中智四川', en: 'CIIC Sichuan (中智四川)' },
      role: { zh: '高级 Java 工程师', en: 'Senior Java Engineer' },
      highlight: false,
      desc: {
        zh: '参与核心研发：数据分片采集器组件自研、主数据子系统。攻坚海量异构数据源动态分片逻辑与线程状态安全控制，交付高吞吐采集 Starter。',
        en: 'Led core R&D for the custom data-sharding collector SDK Starter and Master Data subsystem, solving multi-source dynamic sharding and concurrent thread-state safety.'
      }
    },
    {
      period: '2022.06 - 2025.10',
      company: { zh: '上海大汉三通 - 西南研发中心', en: 'Shanghai Dahan Telecom - SW R&D Center' },
      role: { zh: '开发组长 / 研发负责人 · 🏆 年度技术尖兵', en: 'Tech Lead / R&D Owner · 🏆 Annual Tech Pioneer' },
      highlight: true,
      desc: {
        zh: '主导融通合通信平台、大汉 ERP 流程中台（56+ Camunda 流程）、大汉物联网平台及公安专网短信平台。带队完成单体向 SpringCloud 微服务割接重构。',
        en: 'Led microservices migration (SpringCloud + Vue), Apache Mina persistent-connection gateway (+300% throughput), Camunda 56+ workflows, and high-security police SMS platform.'
      }
    },
    {
      period: '2021.08 - 2022.05',
      company: { zh: '重庆忽米网络有限公司', en: 'Chongqing Hoomi Industrial Internet' },
      role: { zh: '高级 Java 工程师 / 产品分支负责人', en: 'Senior Java Engineer / Product Branch Lead' },
      highlight: false,
      desc: {
        zh: '主导国家级工业互联网大数据平台建设，统筹存储底座 [hbds]、Spark 实时计算引擎 [job] 与分布式任务调度系统 [schedule]。',
        en: 'Led the Industrial Internet Big Data PaaS modules: heterogeneous storage [hbds], Spark real-time compute [job], and distributed scheduler [schedule].'
      }
    },
    {
      period: '2019.07 - 2021.07',
      company: { zh: '德特赛维技术有限公司', en: 'DeteTech Co., Ltd.' },
      role: { zh: '中级 Java 工程师', en: 'Java Engineer' },
      highlight: false,
      desc: {
        zh: '参与自主研发 DGIS 空间数图转换平台，负责核心结构设计与基于 Spark / HBase 的亿级空间数据切片渲染。',
        en: 'Core architecture & spatial computing for DGIS data-map platform, delivering Spark + HBase tiling for 100M+ geospatial records.'
      }
    },
    {
      period: '2018.08 - 2019.07',
      company: { zh: '四川久远银海软件股份有限公司', en: 'Sichuan Jiuyuan Yinhai Software' },
      role: { zh: '初级 Java 工程师', en: 'Junior Java Engineer' },
      highlight: false,
      desc: {
        zh: '参与上市企业核心医疗产品「银海三端 DRG 医保结算系统」研发，负责 Oracle 复杂存储过程与万级报表流式导出。',
        en: 'Developed core modules for the 3-tier DRG medical insurance settlement system, complex Oracle stored procedures, and streaming POI/ES exports.'
      }
    }
  ],
  skills: [
    {
      group: { zh: 'Java 内核与高并发', en: 'Java Core & Concurrency' },
      items: ['JavaEE', 'JDK源码', 'JVM 调优', 'G1 / ZGC', 'JUC 并发编程', 'OOP / AOP', '23种设计模式', 'DDD 领域驱动']
    },
    {
      group: { zh: '微服务与通信底座', en: 'Microservices & Networking' },
      items: ['Spring Boot', 'Spring Cloud', 'Nacos / Apollo', 'Apache Mina Socket', 'Redisson 分布式锁', '分布式事务', 'MyBatis / Plus']
    },
    {
      group: { zh: '数据存储与中间件', en: 'Data, Storage & Middleware' },
      items: ['MySQL (单表亿级调优)', 'Oracle (存储过程)', 'Redis', 'Kafka', 'Elasticsearch', 'MinIO', 'Camunda (56+ 流程)', 'XXL-Job']
    },
    {
      group: { zh: '大数据与空间 GIS', en: 'Big Data & Geospatial GIS' },
      items: ['Seatunnel', 'DataX 分片算法', 'Hadoop / Hive', 'HBase', 'Spark', 'DGIS 空间切片']
    },
    {
      group: { zh: 'AI Native 与大模型工程', en: 'AI Native & LLM Engineering' },
      items: ['Spring AI', 'LangChain4j', 'RAG 知识库', 'AI Agent', 'MCP 协议', 'DeepSeek / Qwen']
    },
    {
      group: { zh: '工程管理与全栈能力', en: 'Leadership & Full-Stack' },
      items: ['研发组长带队', 'Vue / ElementUI', 'Linux / Docker', '信创国产化适配', 'CET-4', 'LeetCode']
    }
  ],
  projects: [
    {
      cat: 'arch',
      time: '2025 - 2026',
      tag: { zh: '核心自研 SDK', en: 'Custom SDK Starter' },
      title: { zh: '水土云-大数据平台-数据分片采集器组件', en: 'Shuitu Cloud - Multi-Source Sharding Collector SDK' },
      desc: {
        zh: '针对原有 Kettle 采集器速度慢、扩展难瓶颈，自研轻量级多数据源分片采集 SDK Starter，支撑主数据系统高效构建。',
        en: 'Built a lightweight multi-source sharding collector SDK Starter to replace slow Kettle jobs for the Master Data platform.'
      },
      bullets: {
        zh: [
          '深入对比 Seatunnel 与 DataX 分片哲学，自研统一元数据读取与分片 Starter。',
          '动态兼容 10+ 类主流及国产异构数据源，基于多线程状态机控制杜绝 OOM。'
        ],
        en: [
          'Analyzed Seatunnel & DataX sharding internals to craft a unified metadata & sharding Starter.',
          'Supports 10+ heterogeneous & domestic databases with OOM-free concurrent state control.'
        ]
      },
      techs: ['SpringBoot', 'Starter封装', 'Seatunnel分片', '多线程并发', '多数据源']
    },
    {
      cat: 'telecom',
      time: '2022 - 2025',
      tag: { zh: '亿级 SaaS + AI', en: '100M+ SaaS + AI' },
      title: { zh: '大汉-短信云 | 汉武际通信 SaaS 平台', en: 'Dahan SMS Cloud & Hanwuji Messaging SaaS' },
      desc: {
        zh: '面向万级企业客户的海量消息通信云平台，提供多通道聚合发送、智能风控路由与 RCS 5G 消息会话服务。',
        en: 'Enterprise messaging SaaS serving 10,000+ clients with multi-channel routing, risk control, and 5G RCS chatbots.'
      },
      bullets: {
        zh: [
          '优化海量短信模板聚类算法，提升自动归类与风控准确率；主导 OP/WEB 高危漏洞加固。',
          '基于 DeepSeek / Qwen 落地 AI-Chatbot，成功交付银保信与广州日报 RCS 智能机器人。'
        ],
        en: [
          'Optimized template clustering algorithms for risk control and led full-stack security hardening.',
          'Delivered DeepSeek/Qwen AI-Chatbots for China Banking & Insurance and Guangzhou Daily RCS.'
        ]
      },
      techs: ['SpringAI', 'SpringCloud', 'Nacos', 'ElasticSearch', 'Redis', 'DeepSeek/Qwen']
    },
    {
      cat: 'telecom',
      time: '2022 - 2025',
      tag: { zh: '微服务全栈重构', en: 'Microservices Refactor' },
      title: { zh: '大汉融合通信平台升级改造', en: 'Dahan Converged Communication Platform Upgrade' },
      desc: {
        zh: '带队将老旧 SpringBoot + Layui 单体平滑割接至 SpringCloud + Vue 微服务架构，凭此项目获评年度技术尖兵。',
        en: 'Led full-stack migration from SpringBoot+Layui monolith to SpringCloud+Vue microservices.'
      },
      bullets: {
        zh: [
          '重构无状态通道插件适配层；基于 Apache Mina 重写直连通信子系统，吞吐提升 300%。',
          '分布式文件平滑迁移至 MinIO，实现定时任务动态注册与高并发调优。'
        ],
        en: [
          'Rebuilt stateless channel plugins & Apache Mina persistent socket gateway (+300% throughput).',
          'Migrated distributed storage to MinIO with dynamic job registration.'
        ]
      },
      techs: ['SpringCloud', 'Apache Mina', 'MinIO', 'Nacos', 'Vue/ElementUI', 'Redis']
    },
    {
      cat: 'telecom',
      time: '2022 - 2025',
      tag: { zh: '公安专网高安全', en: 'High-Security Intranet' },
      title: { zh: '蓝盾公安局短信专网平台', en: 'BlueShield Police Intranet SMS Platform' },
      desc: {
        zh: '为公安系统高安全、多网域物理隔离场景量身定制的通信 SaaS 平台，支撑亿级警务通知可靠送达。',
        en: 'Custom high-security SMS platform for physically isolated police networks handling 100M+ records.'
      },
      bullets: {
        zh: [
          '研发内外网双模式与安全网闸数据摆渡；设计三网通道动态自适应限速算法防雪崩。',
          '配合 Kafka 异步削峰与 MySQL 亿级表索引优化，实现海量警务记录秒级检索。'
        ],
        en: [
          'Built cross-network air-gap data ferry and adaptive token-bucket rate limiting across carriers.',
          'Tuned 100M+ row MySQL tables with Kafka buffering for sub-second query response.'
        ]
      },
      techs: ['MySQL亿级优化', 'Kafka', 'Apache Mina', '安全摆渡', '插件架构']
    },
    {
      cat: 'arch',
      time: '2022 - 2025',
      tag: { zh: '流程中台升级', en: 'Workflow Platform' },
      title: { zh: '大汉三通企业级 ERP 平台', en: 'Dahan Enterprise ERP & Camunda Workflow Hub' },
      desc: {
        zh: '企业核心中枢，涵盖财务、审批、报表、人事与供应商全生命周期管理，担任产品研发负责人。',
        en: 'Core enterprise ERP covering finance, approvals, reporting, and vendor management.'
      },
      bullets: {
        zh: [
          '淘汰老旧引擎，无缝接入 Camunda 支撑全司 56+ 复杂审批流与 56*n 动态低代码表单。',
          '共享存储升级至 MinIO，结合 OpenOffice 实现多格式文档在线秒级预览。'
        ],
        en: [
          'Migrated to Camunda workflow engine powering 56+ complex approval flows and dynamic forms.',
          'Upgraded file storage to MinIO with OpenOffice online document preview.'
        ]
      },
      techs: ['Camunda', 'MinIO', 'JimuReport', 'OpenOffice', '低代码表单']
    },
    {
      cat: 'arch',
      time: '2022 - 2025',
      tag: { zh: '物联网多租户', en: 'IoT Multi-Tenant' },
      title: { zh: '大汉三通物联网卡运营管理平台', en: 'Dahan IoT SIM Lifecycle & Operations Platform' },
      desc: {
        zh: '集客户端、运营商端、运营管理端三方于一体的物联网卡全生命周期进销存与流量监控平台。',
        en: '3-tier IoT SIM inventory, billing, and traffic monitoring platform across major carriers.'
      },
      bullets: {
        zh: [
          '抽象多运营商标准化插件 API；设计高频接口分布式令牌桶限流与 ELK 链路告警。'
        ],
        en: [
          'Standardized carrier plugin APIs with distributed rate limiting and ELK observability.'
        ]
      },
      techs: ['SpringCloud', 'Apollo', 'ELK', 'Docker', '接口限流']
    },
    {
      cat: 'bigdata',
      time: '2021 - 2022',
      tag: { zh: '国家级工业互联', en: 'Industrial Big Data' },
      title: { zh: '忽米工业互联网平台-大数据中台', en: 'Hoomi Industrial Internet Big Data PaaS' },
      desc: {
        zh: '支撑工业海量时序数据存储、批流实时计算与自动化调度的大数据 PaaS 底层平台。',
        en: 'PaaS platform for industrial time-series storage, Spark streaming, and distributed scheduling.'
      },
      bullets: {
        zh: [
          '负责存储中枢 [hbds]、Spark 实时计算引擎 [job] 及高可靠分布式调度系统 [schedule]。'
        ],
        en: [
          'Owned storage hub [hbds] (MySQL/HBase/Hive), Spark engine [job], and [schedule] DAG.'
        ]
      },
      techs: ['Hadoop / CDH', 'Spark', 'HBase', 'Hive', '分布式调度']
    },
    {
      cat: 'bigdata',
      time: '2019 - 2021',
      tag: { zh: 'GIS 亿级渲染', en: 'Geospatial Big Data' },
      title: { zh: 'DGIS 空间数图转换平台', en: 'DGIS Spatial Data-to-Map Platform' },
      desc: {
        zh: '结合 GIS 专业背景，为海量地理坐标、矢量数图转换与层级切片提供高性能计算能力。',
        en: 'High-performance geospatial coordinate conversion and multi-level map tiling engine.'
      },
      bullets: {
        zh: [
          '基于 Spark 分布式预切片与 HBase 金字塔索引，实现亿级地理数据秒级缩放渲染。'
        ],
        en: [
          'Implemented Spark distributed pre-tiling and HBase pyramid indexing for 100M+ map features.'
        ]
      },
      techs: ['Spark', 'HBase', 'PostGIS', 'Dubbo', 'Quartz']
    },
    {
      cat: 'arch',
      time: '2018 - 2019',
      tag: { zh: '医疗大数据', en: 'Healthcare FinTech' },
      title: { zh: '银海三端 DRG 医保支付指标结算系统', en: 'Yinhai 3-Tier DRG Medical Settlement System' },
      desc: {
        zh: '基于国家 DRG 标准的医保结算指标平台，协同医院、医保局、卫计委三端核心业务。',
        en: 'National DRG medical insurance settlement platform connecting hospitals and regulators.'
      },
      bullets: {
        zh: [
          '编写复杂 Oracle 存储过程与分析函数；结合 POI 与 ES 实现数万级病案报表高速导出。'
        ],
        en: [
          'Authored complex Oracle stored procedures and high-speed POI + Elasticsearch report exports.'
        ]
      },
      techs: ['Oracle 复杂SQL', 'Elasticsearch', 'POI 报表', 'SSM']
    }
  ],
  contact: {
    phone: '13330353043',
    email: '13330353043@163.com',
    wechat: '13330353043',
    blog: 'https://www.cnblogs.com/coder-ydq',
    leetcode: 'https://leetcode-cn.com/u/ydq-2',
    city: { zh: '重庆 / 成都 (随时到岗)', en: 'Chongqing / Chengdu (Immediate)' }
  }
};

/* ---------- Utilities ---------- */
function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || key;
}

function showToast(msg) {
  const el = document.getElementById('ubuntu-toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function copyText(text, label) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => showToast(t('copied') + text));
  } else {
    showToast(`${label}: ${text}`);
  }
}

/* ---------- Clock ---------- */
function updateClock() {
  const now = new Date();
  const clockEl = document.getElementById('top-clock');
  if (currentLang === 'zh') {
    const m = now.getMonth() + 1;
    const d = now.getDate();
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    clockEl.textContent = `${m}月${d}日 ${days[now.getDay()]} ${hh}:${mm}`;
  } else {
    clockEl.textContent = now.toLocaleDateString('en-US', {
      weekday: 'short', month: 'short', day: 'numeric'
    }) + ' ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  }
}

/* ---------- Renderers ---------- */
function renderAboutTab(tab) {
  const L = currentLang;
  if (tab === 'about') {
    const p = RESUME_DATA.profile;
    return `
      <div style="padding-top: 8px;">
        <div class="avatar-circle">
          <svg viewBox="0 0 100 100" width="88" height="88">
            <polygon points="20,38 28,16 42,30" fill="#E95420"/>
            <polygon points="80,38 72,16 58,30" fill="#E95420"/>
            <rect x="20" y="26" width="60" height="52" rx="18" fill="#2c001e"/>
            <rect x="26" y="32" width="48" height="36" rx="12" fill="#141414"/>
            <circle cx="39" cy="48" r="5" fill="#38bdf8"/><circle cx="38" cy="46.5" r="1.8" fill="#fff"/>
            <circle cx="61" cy="48" r="5" fill="#38bdf8"/><circle cx="60" cy="46.5" r="1.8" fill="#fff"/>
            <path d="M45 57 Q50 62 55 57" stroke="#E95420" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <circle cx="32" cy="56" r="3.5" fill="#fda4af" opacity="0.8"/>
            <circle cx="68" cy="56" r="3.5" fill="#fda4af" opacity="0.8"/>
          </svg>
        </div>
        <h1 class="profile-name">${p.name[L]}</h1>
        <p class="profile-role">${p.role[L]}</p>
        <div class="profile-badges">
          ${p.badges[L].map((b, i) => `<span class="u-badge ${i > 0 ? 'neutral' : ''}">${b}</span>`).join('')}
        </div>
        <ul class="bio-list">
          ${p.bullets[L].map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    `;
  }
  if (tab === 'experience') {
    const edu = RESUME_DATA.education;
    return `
      <div class="section-heading">
        <span>${L === 'zh' ? '🎓 教育背景 & 8年工作履历' : '🎓 Education & Work Experience'}</span>
      </div>
      <div class="u-card highlight">
        <div class="u-card-header">
          <span class="u-card-title">${edu.school[L]}</span>
          <span class="u-card-meta">${edu.degree[L]}</span>
        </div>
        <div class="u-card-desc">${edu.certs[L]}</div>
      </div>
      ${RESUME_DATA.experience.map(exp => `
        <div class="u-card ${exp.highlight ? 'highlight' : ''}">
          <div class="u-card-header">
            <span class="u-card-title">${exp.company[L]}</span>
            <span class="u-card-meta">${exp.period}</span>
          </div>
          <div class="u-card-sub">${exp.role[L]}</div>
          <div class="u-card-desc">${exp.desc[L]}</div>
        </div>
      `).join('')}
    `;
  }
  if (tab === 'skills') {
    return `
      <div class="section-heading">
        <span>${L === 'zh' ? '🛠️ 技术全景矩阵' : '🛠️ Technical Skills Matrix'}</span>
      </div>
      ${RESUME_DATA.skills.map(s => `
        <div class="u-card">
          <div class="u-card-title" style="margin-bottom:8px;">${s.group[L]}</div>
          <div class="tech-pills">
            ${s.items.map(item => `<span class="tech-pill">${item}</span>`).join('')}
          </div>
        </div>
      `).join('')}
    `;
  }
  if (tab === 'projects') {
    const filters = [
      { id: 'all', zh: '全部 (9)', en: 'All (9)' },
      { id: 'telecom', zh: '通信与高并发 (3)', en: 'Messaging & High-QPS (3)' },
      { id: 'arch', zh: '架构与中台 (4)', en: 'Architecture & ERP (4)' },
      { id: 'bigdata', zh: '大数据与GIS (2)', en: 'Big Data & GIS (2)' }
    ];
    const list = RESUME_DATA.projects.filter(p => activeProjectFilter === 'all' || p.cat === activeProjectFilter);
    return `
      <div class="section-heading">
        <span>${L === 'zh' ? '🚀 核心重大项目与技术攻坚' : '🚀 Featured Engineering Projects'}</span>
      </div>
      <div class="filter-bar">
        ${filters.map(f => `
          <button class="filter-chip ${activeProjectFilter === f.id ? 'active' : ''}" data-filter="${f.id}">
            ${f[L]}
          </button>
        `).join('')}
      </div>
      ${list.map(p => `
        <div class="u-card">
          <div class="u-card-header">
            <span class="u-card-title">${p.title[L]}</span>
            <span class="u-card-meta">${p.time} · ${p.tag[L]}</span>
          </div>
          <div class="u-card-desc">${p.desc[L]}</div>
          <ul class="u-card-bullets">
            ${p.bullets[L].map(b => `<li>${b}</li>`).join('')}
          </ul>
          <div class="tech-pills">
            ${p.techs.map(tech => `<span class="tech-pill">${tech}</span>`).join('')}
          </div>
        </div>
      `).join('')}
    `;
  }
  if (tab === 'contact') {
    const c = RESUME_DATA.contact;
    return `
      <div class="section-heading">
        <span>${L === 'zh' ? '📬 联系方式 & 面试邀约' : '📬 Contact & Availability'}</span>
        <button class="action-btn" onclick="window.print()">🖨️ ${L === 'zh' ? '打印 / 导出 PDF' : 'Print / PDF'}</button>
      </div>
      <div class="contact-grid">
        <div class="contact-item">
          <div>
            <div style="font-size:12px;color:#aaa;">${L === 'zh' ? '电话 / 微信' : 'Phone / WeChat'}</div>
            <div style="font-size:15px;font-weight:500;margin-top:2px;">${c.phone}</div>
          </div>
          <button class="action-btn" onclick="copyText('${c.phone}', 'Phone')">${L === 'zh' ? '复制' : 'Copy'}</button>
        </div>
        <div class="contact-item">
          <div>
            <div style="font-size:12px;color:#aaa;">${L === 'zh' ? '电子邮箱' : 'Email'}</div>
            <div style="font-size:14px;font-weight:500;margin-top:2px;">${c.email}</div>
          </div>
          <button class="action-btn" onclick="copyText('${c.email}', 'Email')">${L === 'zh' ? '复制' : 'Copy'}</button>
        </div>
        <div class="contact-item">
          <div>
            <div style="font-size:12px;color:#aaa;">${L === 'zh' ? '技术博客 (博客园)' : 'Tech Blog (Cnblogs)'}</div>
            <div style="font-size:13px;margin-top:2px;">cnblogs.com/coder-ydq</div>
          </div>
          <a class="action-btn secondary" href="${c.blog}" target="_blank" rel="noopener">↗ ${L === 'zh' ? '访问' : 'Open'}</a>
        </div>
        <div class="contact-item">
          <div>
            <div style="font-size:12px;color:#aaa;">LeetCode</div>
            <div style="font-size:13px;margin-top:2px;">leetcode-cn.com/u/ydq-2</div>
          </div>
          <a class="action-btn secondary" href="${c.leetcode}" target="_blank" rel="noopener">↗ ${L === 'zh' ? '访问' : 'Open'}</a>
        </div>
      </div>
      <div class="u-card highlight" style="margin-top:16px;">
        <div class="u-card-title">${L === 'zh' ? '📍 求职意向与到岗状态' : '📍 Job Target & Availability'}</div>
        <div class="u-card-desc" style="margin-top:6px;">
          ${L === 'zh'
            ? '期望岗位：高级 Java 工程师 / 开发组长 / 架构师 ｜ 期望城市：重庆 / 成都 ｜ 状态：随时到岗，欢迎技术交流与面试邀约！'
            : 'Target Roles: Senior Java Engineer / Tech Lead / Architect | Location: Chongqing / Chengdu | Status: Available immediately.'}
        </div>
      </div>
    `;
  }
  return '';
}

/* ---------- Window Manager ---------- */
function getAppConfig(appId) {
  const configs = {
    about: { titleKey: 'win_about', w: 820, h: 560, x: 140, y: 42 },
    experience: { titleKey: 'win_experience', w: 740, h: 520, x: 180, y: 64 },
    projects: { titleKey: 'win_projects', w: 780, h: 540, x: 200, y: 54 },
    skills: { titleKey: 'win_skills', w: 700, h: 500, x: 220, y: 72 },
    contact: { titleKey: 'win_contact', w: 660, h: 420, x: 240, y: 90 },
    terminal: { titleKey: 'win_terminal', w: 680, h: 430, x: 170, y: 80 },
    settings: { titleKey: 'win_settings', w: 600, h: 410, x: 210, y: 95 },
    chrome: { titleKey: 'win_chrome', w: 820, h: 530, x: 150, y: 55 },
    vscode: { titleKey: 'win_vscode', w: 820, h: 530, x: 165, y: 65 },
    trash: { titleKey: 'win_trash', w: 500, h: 340, x: 260, y: 120 }
  };
  return configs[appId];
}

function openApp(appId, initialTab = 'about') {
  closeActivities();
  const existing = openWindows.get(appId);
  if (existing) {
    existing.classList.remove('minimized');
    focusWindow(appId);
    if (appId === 'about' && initialTab) {
      switchAboutTab(existing, initialTab);
    }
    return;
  }

  const cfg = getAppConfig(appId);
  if (!cfg) return;

  const win = document.createElement('div');
  win.className = 'window';
  win.dataset.app = appId;
  win.style.width = Math.min(cfg.w, Math.max(360, window.innerWidth - 180)) + 'px';
  win.style.height = Math.min(cfg.h, Math.max(320, window.innerHeight - 80)) + 'px';
  win.style.left = Math.max(66, Math.min(cfg.x, window.innerWidth - parseInt(win.style.width, 10) - 110)) + 'px';
  win.style.top = Math.min(cfg.y, Math.max(12, window.innerHeight - parseInt(win.style.height, 10) - 40)) + 'px';

  win.innerHTML = `
    <div class="window-titlebar">
      <div class="window-title">${t(cfg.titleKey)}</div>
      <div class="window-controls">
        <button class="win-btn min" title="Minimize">−</button>
        <button class="win-btn max" title="Maximize">□</button>
        <button class="win-btn close" title="Close">×</button>
      </div>
    </div>
    <div class="window-body"></div>
  `;

  document.getElementById('windows-layer').appendChild(win);
  openWindows.set(appId, win);
  renderWindowBody(appId, win, initialTab);
  bindWindowEvents(appId, win);
  focusWindow(appId);
  syncDockState();
}

function renderWindowBody(appId, win, initialTab = 'about') {
  const body = win.querySelector('.window-body');
  if (appId === 'about') {
    const activeTab = win.dataset.tab || initialTab;
    win.dataset.tab = activeTab;
    const tabs = [
      { id: 'about', icon: '👤', key: 'tab_about' },
      { id: 'experience', icon: '💼', key: 'tab_exp' },
      { id: 'skills', icon: '⚡', key: 'tab_skills' },
      { id: 'projects', icon: '🚀', key: 'tab_projects' },
      { id: 'contact', icon: '✉️', key: 'tab_contact' }
    ];
    body.innerHTML = `
      <div class="about-layout">
        <div class="about-sidebar">
          ${tabs.map(tb => `
            <button class="about-tab-btn ${tb.id === activeTab ? 'active' : ''}" data-tab="${tb.id}">
              <span>${tb.icon}</span><span>${t(tb.key)}</span>
            </button>
          `).join('')}
        </div>
        <div class="about-content">${renderAboutTab(activeTab)}</div>
      </div>
    `;
    bindAboutBodyEvents(win);
    return;
  }

  if (['experience', 'skills', 'projects', 'contact'].includes(appId)) {
    body.innerHTML = `<div class="about-content" style="height:100%;">${renderAboutTab(appId)}</div>`;
    bindProjectFilters(win);
    return;
  }

  if (appId === 'terminal') {
    renderTerminal(body);
    return;
  }

  if (appId === 'settings') {
    renderSettings(body);
    return;
  }

  if (appId === 'chrome') {
    renderChrome(body);
    return;
  }

  if (appId === 'vscode') {
    renderVSCode(body);
    return;
  }

  if (appId === 'trash') {
    body.innerHTML = `
      <div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;background:#141414;">
        <div style="font-size:48px;margin-bottom:10px;">🗑️</div>
        <h3 style="font-size:18px;margin-bottom:8px;">${t('trash_empty')}</h3>
        <p style="font-size:13px;color:#aaa;max-width:340px;margin-bottom:20px;">${t('trash_hint')}</p>
        <div style="display:flex;gap:10px;">
          <button class="action-btn secondary" onclick="showToast('${t('trash_empty')}')">${t('restore')}</button>
          <button class="action-btn" onclick="showToast('${t('trash_empty')}')">${t('empty_trash')}</button>
        </div>
      </div>
    `;
  }
}

function bindAboutBodyEvents(win) {
  win.querySelectorAll('.about-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchAboutTab(win, btn.dataset.tab));
  });
  bindProjectFilters(win);
}

function switchAboutTab(win, tabId) {
  win.dataset.tab = tabId;
  win.querySelectorAll('.about-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  win.querySelector('.about-content').innerHTML = renderAboutTab(tabId);
  bindProjectFilters(win);
}

function bindProjectFilters(win) {
  win.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      activeProjectFilter = chip.dataset.filter;
      const container = win.querySelector('.about-content');
      container.innerHTML = renderAboutTab('projects');
      bindProjectFilters(win);
    });
  });
}

function bindWindowEvents(appId, win) {
  win.addEventListener('mousedown', () => focusWindow(appId));

  win.querySelector('.win-btn.close').addEventListener('click', (e) => {
    e.stopPropagation();
    win.remove();
    openWindows.delete(appId);
    syncDockState();
  });

  win.querySelector('.win-btn.min').addEventListener('click', (e) => {
    e.stopPropagation();
    win.classList.add('minimized');
    syncDockState();
  });

  win.querySelector('.win-btn.max').addEventListener('click', (e) => {
    e.stopPropagation();
    win.classList.toggle('maximized');
  });

  // Dragging
  const bar = win.querySelector('.window-titlebar');
  let dragging = false, startX = 0, startY = 0, origX = 0, origY = 0;

  bar.addEventListener('mousedown', (e) => {
    if (e.target.closest('.win-btn') || win.classList.contains('maximized')) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origX = win.offsetLeft;
    origY = win.offsetTop;
    document.body.style.cursor = 'move';
  });

  window.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    win.style.left = Math.max(56, origX + dx) + 'px';
    win.style.top = Math.max(0, origY + dy) + 'px';
  });

  window.addEventListener('mouseup', () => {
    if (dragging) {
      dragging = false;
      document.body.style.cursor = '';
    }
  });
}

function focusWindow(appId) {
  const win = openWindows.get(appId);
  if (!win) return;
  zCounter += 1;
  win.style.zIndex = zCounter;
  document.querySelectorAll('.dock-item[data-app]').forEach(d => {
    d.classList.toggle('focused', d.dataset.app === appId && !win.classList.contains('minimized'));
  });
}

function syncDockState() {
  document.querySelectorAll('.dock-item[data-app]').forEach(d => {
    const appId = d.dataset.app;
    const win = openWindows.get(appId);
    d.classList.toggle('open', !!win);
    if (!win || win.classList.contains('minimized')) {
      d.classList.remove('focused');
    }
  });
}

/* ---------- Terminal App ---------- */
const VFS_FILES = {
  'README.md': '# Yang Deqiu (杨德秋)\n8+ Years Senior Java Architect & Tech Lead\nAward: Annual Tech Pioneer @ Dahan Telecom\nLocation: Chongqing / Chengdu (Immediate)',
  'resume.txt': 'Name: 杨德秋 (Yang Deqiu)\nRole: Senior Java Architect / Tech Lead\nExperience: 2018 - 2026 (8+ Years)\nCore: Java, SpringCloud, Apache Mina, Kafka, MySQL (100M+), Camunda, Spring AI\nPhone: 13330353043\nEmail: 13330353043@163.com',
  'skills.json': JSON.stringify({
    java: ['JVM (G1/ZGC)', 'JUC', 'DDD'],
    microservices: ['SpringCloud', 'Nacos', 'Apache Mina', 'Redisson'],
    data: ['MySQL 100M+ Tuning', 'Kafka', 'Redis', 'Elasticsearch', 'MinIO'],
    bigdata: ['Seatunnel', 'DataX', 'Spark', 'HBase'],
    ai: ['Spring AI', 'LangChain4j', 'RAG', 'DeepSeek', 'Qwen']
  }, null, 2)
};

function renderTerminal(body) {
  body.innerHTML = `
    <div class="terminal-body" id="term-scroll">
      <div class="term-line" style="color:#d3d7cf;">Ubuntu 22.04.4 LTS (ydq-portfolio x86_64)</div>
      <div class="term-line" style="color:#ad7fa8;">Type <b style="color:#fce94f;">help</b> for commands, or try <b style="color:#8ae234;">about</b>, <b style="color:#8ae234;">projects</b>, <b style="color:#8ae234;">skills</b>, <b style="color:#8ae234;">cat resume.txt</b>, <b style="color:#8ae234;">sudo hire</b>.</div>
      <div id="term-output"></div>
      <div class="term-input-row">
        <span class="term-prompt">ydq@ubuntu</span>:<span class="term-path">~</span>$
        <input id="term-input" class="term-input" autocomplete="off" autofocus />
      </div>
    </div>
  `;
  const input = body.querySelector('#term-input');
  const output = body.querySelector('#term-output');
  const scroll = body.querySelector('#term-scroll');

  body.addEventListener('click', () => input.focus());

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      if (historyIndex < terminalHistory.length - 1) {
        historyIndex++;
        input.value = terminalHistory[terminalHistory.length - 1 - historyIndex];
      }
      e.preventDefault();
      return;
    }
    if (e.key === 'ArrowDown') {
      if (historyIndex > 0) {
        historyIndex--;
        input.value = terminalHistory[terminalHistory.length - 1 - historyIndex];
      } else {
        historyIndex = -1;
        input.value = '';
      }
      e.preventDefault();
      return;
    }
    if (e.key !== 'Enter') return;

    const raw = input.value.trim();
    input.value = '';
    if (!raw) return;
    terminalHistory.push(raw);
    historyIndex = -1;

    appendTermLine(output, `<span class="term-prompt">ydq@ubuntu</span>:<span class="term-path">~</span>$ ${escapeHtml(raw)}`);
    const res = runTermCommand(raw);
    if (res === '__CLEAR__') {
      output.innerHTML = '';
    } else if (res) {
      appendTermLine(output, res);
    }
    scroll.scrollTop = scroll.scrollHeight;
  });
}

function appendTermLine(container, html) {
  const div = document.createElement('div');
  div.className = 'term-line';
  div.innerHTML = html;
  container.appendChild(div);
}

function escapeHtml(s) {
  return s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function runTermCommand(raw) {
  const parts = raw.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = parts.slice(1).join(' ');

  if (cmd === 'clear') return '__CLEAR__';
  if (cmd === 'whoami') return 'ydq (杨德秋 · Senior Java Architect & Tech Lead)';
  if (cmd === 'pwd') return '/home/ydq';
  if (cmd === 'ls') return Object.keys(VFS_FILES).join('   ');
  if (cmd === 'history') return terminalHistory.map((h, i) => `  ${i + 1}  ${escapeHtml(h)}`).join('\n');
  if (cmd === 'cat') {
    if (!arg) return 'Usage: cat &lt;filename&gt;';
    return VFS_FILES[arg] ? escapeHtml(VFS_FILES[arg]) : `cat: ${escapeHtml(arg)}: No such file`;
  }
  if (cmd === 'help') {
    return [
      'Available commands:',
      '  ls, pwd, whoami, history, clear, exit',
      '  cat README.md | cat resume.txt | cat skills.json',
      '  about, exp, skills, projects, contact, settings, chrome, vscode',
      '  lang zh | lang en    (Switch interface language)',
      '  sudo hire            (Quick contact & interview card)'
    ].join('\n');
  }
  if (cmd === 'lang') {
    if (arg === 'zh' || arg === 'en') {
      setLanguage(arg);
      return `Language switched to ${arg.toUpperCase()}.`;
    }
    return 'Usage: lang zh | lang en';
  }
  if (cmd === 'exit') {
    const win = openWindows.get('terminal');
    if (win) { win.remove(); openWindows.delete('terminal'); syncDockState(); }
    return '';
  }
  if (raw.toLowerCase() === 'sudo hire') {
    openApp('contact');
    return '<span style="color:#8ae234;">[SUCCESS] Opening Contact & Interview Invitation window...</span>';
  }
  const map = { about: 'about', exp: 'experience', experience: 'experience', skills: 'skills', projects: 'projects', contact: 'contact', settings: 'settings', chrome: 'chrome', code: 'vscode', vscode: 'vscode' };
  if (map[cmd]) {
    openApp(map[cmd]);
    return `Launching ${map[cmd]}...`;
  }
  return `${escapeHtml(cmd)}: command not found. Type 'help' for available commands.`;
}

/* ---------- Settings App ---------- */
function renderSettings(body) {
  const L = currentLang;
  const walls = [
    { id: 'wall-1', name: L === 'zh' ? 'Ubuntu 22.04 紫韵水母' : 'Jammy Jellyfish (Default)', bg: 'linear-gradient(135deg,#2c001e,#8e2458,#c94b2a)' },
    { id: 'wall-2', name: L === 'zh' ? '深空极光之夜' : 'Deep Space Aurora', bg: 'linear-gradient(135deg,#0b1021,#17203d,#241942)' },
    { id: 'wall-3', name: L === 'zh' ? '暗夜黑曜石' : 'Obsidian Minimal', bg: 'linear-gradient(160deg,#121212,#1f1a24,#2b1420)' }
  ];
  body.innerHTML = `
    <div style="padding:22px;background:#141414;height:100%;overflow:auto;">
      <div class="section-heading"><span>${L === 'zh' ? '🖼️ 桌面壁纸' : '🖼️ Desktop Wallpaper'}</span></div>
      <div class="wallpaper-grid">
        ${walls.map(w => `
          <div class="wallpaper-option ${currentWallpaper === w.id ? 'active' : ''}" data-wall="${w.id}">
            <div class="wallpaper-preview" style="background:${w.bg};"></div>
            <div class="wallpaper-label">${w.name}</div>
          </div>
        `).join('')}
      </div>
      <div class="section-heading" style="margin-top:24px;"><span>${L === 'zh' ? '🌐 界面语言' : '🌐 Interface Language'}</span></div>
      <div style="display:flex;gap:10px;">
        <button class="action-btn ${L === 'zh' ? '' : 'secondary'}" onclick="setLanguage('zh')">简体中文</button>
        <button class="action-btn ${L === 'en' ? '' : 'secondary'}" onclick="setLanguage('en')">English</button>
      </div>
    </div>
  `;
  body.querySelectorAll('.wallpaper-option').forEach(opt => {
    opt.addEventListener('click', () => {
      currentWallpaper = opt.dataset.wall;
      const desk = document.getElementById('desktop');
      desk.className = 'desktop ' + currentWallpaper;
      renderSettings(body);
    });
  });
}

/* ---------- Chrome App ---------- */
function renderChrome(body) {
  const L = currentLang;
  // Use Google webhp?igu=1 by default (like everoot.github.io), with one-click Bing switch for CN networks
  let homeUrl = 'https://www.google.com/webhp?igu=1';
  let displayUrl = 'https://www.google.com';
  let engine = 'google';

  body.innerHTML = `
    <div class="chrome-shell">
      <div class="chrome-toolbar">
        <button class="chrome-icon-btn" id="chrome-refresh" title="${L === 'zh' ? '刷新' : 'Refresh'}">
          <img src="assets/themes/Yaru/status/chrome_refresh.svg" alt="Refresh">
        </button>
        <button class="chrome-icon-btn" id="chrome-home" title="${L === 'zh' ? '主页' : 'Home'}">
          <img src="assets/themes/Yaru/status/chrome_home.svg" alt="Home">
        </button>
        <input id="chrome-url-bar" class="chrome-url-input" type="url" spellcheck="false" autocomplete="off" value="${displayUrl}" />
        <button class="chrome-engine-btn" id="chrome-engine-toggle" title="${L === 'zh' ? '切换搜索引擎 (Google / 必应)' : 'Switch Search Engine'}">
          ${L === 'zh' ? '切换必应' : 'Bing'}
        </button>
      </div>
      <iframe id="chrome-screen" class="chrome-frame" title="Ubuntu Chrome Url" src="${homeUrl}"></iframe>
    </div>
  `;

  const frame = body.querySelector('#chrome-screen');
  const urlBar = body.querySelector('#chrome-url-bar');
  const engineBtn = body.querySelector('#chrome-engine-toggle');

  const navigateTo = (raw) => {
    let val = raw.trim();
    if (!val) return;
    if (!val.startsWith('http://') && !val.startsWith('https://')) {
      if (val.includes('.') && !val.includes(' ')) {
        val = 'https://' + val;
      } else {
        val = engine === 'google'
          ? `https://www.google.com/search?igu=1&q=${encodeURIComponent(val)}`
          : `https://cn.bing.com/search?q=${encodeURIComponent(val)}`;
      }
    }
    urlBar.value = val;
    frame.src = val;
  };

  body.querySelector('#chrome-refresh').addEventListener('click', () => {
    frame.src = frame.src;
  });

  body.querySelector('#chrome-home').addEventListener('click', () => {
    urlBar.value = displayUrl;
    frame.src = homeUrl;
  });

  engineBtn.addEventListener('click', () => {
    if (engine === 'google') {
      engine = 'bing';
      homeUrl = 'https://cn.bing.com';
      displayUrl = 'https://cn.bing.com';
      engineBtn.textContent = 'Google';
    } else {
      engine = 'google';
      homeUrl = 'https://www.google.com/webhp?igu=1';
      displayUrl = 'https://www.google.com';
      engineBtn.textContent = L === 'zh' ? '切换必应' : 'Bing';
    }
    urlBar.value = displayUrl;
    frame.src = homeUrl;
  });

  urlBar.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') navigateTo(urlBar.value);
  });
}

/* ---------- VS Code App ---------- */
const VSCODE_FILES = {
  'README.md': {
    icon: '📘',
    lang: 'Markdown',
    isMd: true,
    html: `
      <h1>Ubuntu Portfolio - 杨德秋 (Yang Deqiu)</h1>
      <p>A modern Ubuntu 22.04 GNOME Desktop interactive portfolio &amp; resume simulator deployed at <a href="https://yangdeqiu.github.io/" target="_blank" style="color:#4daafc;">https://yangdeqiu.github.io/</a>.</p>
      <h2>Tech Stack</h2>
      <ul>
        <li><b>HTML5 / CSS3 (Yaru Dark Theme)</b> — Authentic Ubuntu 22.04 GNOME bar, dock, and window manager</li>
        <li><b>Vanilla ES6+ JavaScript</b> — Zero-dependency draggable windows, virtual terminal &amp; i18n (ZH / EN)</li>
        <li><b>GitHub Pages</b> — Static hosting with instant HTTPS delivery</li>
      </ul>
      <h2>Core Highlights (8+ Years Java)</h2>
      <ul>
        <li>🏆 <b>Annual Tech Pioneer</b> @ Shanghai Dahan Telecom (Tech Lead)</li>
        <li>⚡ <b>High-Concurrency Messaging</b> — Apache Mina persistent sockets, Kafka, 100M+ row MySQL tuning</li>
        <li>🧩 <b>Custom Sharding Collector SDK</b> — 10+ heterogeneous data sources, Seatunnel/DataX internals</li>
        <li>🤖 <b>AI Native Engineering</b> — Spring AI, LangChain4j, RAG, DeepSeek / Qwen Chatbots</li>
      </ul>
    `
  },
  'ResumeProfile.java': {
    icon: '☕',
    lang: 'Java 21',
    code: `package com.ydq.portfolio;

public record ResumeProfile(
    String name,
    String role,
    int yearsOfExperience,
    String award,
    String[] locations
) {
    public static ResumeProfile ofYangDeqiu() {
        return new ResumeProfile(
            "杨德秋 (Yang Deqiu)",
            "Senior Java Architect & Tech Lead",
            8,
            "大汉三通 · 年度技术尖兵 (Annual Tech Pioneer)",
            new String[] { "Chongqing", "Chengdu" }
        );
    }
}`
  },
  'DataShardingStarter.java': {
    icon: '☕',
    lang: 'Java 21',
    code: `package com.shuitu.collector.starter;

/**
 * 自研多数据源分片采集器 SDK Starter
 * 兼容 10+ 异构数据源，基于 Seatunnel / DataX 分片哲学
 */
public class DataShardingStarter {
    public void executeConcurrentSharding(DataSourceMeta meta, int parallelism) {
        var shards = ShardingPlanner.splitByRange(meta, parallelism);
        shards.parallelStream().forEach(this::streamWithoutOOM);
    }
}`
  },
  'MinaSocketGateway.java': {
    icon: '☕',
    lang: 'Java 21',
    code: `package com.dahan.gateway.mina;

/**
 * Apache Mina 非阻塞长连接直连通信子系统
 * 动态令牌桶自适应限速 + 无状态通道热拔插 (+300% 吞吐)
 */
public class MinaSocketGateway {
    public void onMessageReceived(IoSession session, SmsPacket packet) {
        AdaptiveRateLimiter.acquire(packet.carrierRoute());
        KafkaProducerBridge.publishAsync("sms-outbound", packet);
    }
}`
  }
};

function renderVSCode(body) {
  const keys = Object.keys(VSCODE_FILES);
  let active = keys[0];
  let liveMode = false;

  const draw = () => {
    if (liveMode) {
      body.innerHTML = `
        <div class="vscode-shell">
          <div class="vscode-topbar">
            <span style="font-size:11.5px;color:#aaa;">GitHub1s Live Mode</span>
            <div class="vscode-search-pill">🔍 yangdeqiu/yangdeqiu.github.io</div>
            <button id="vscode-mode-btn" style="background:#007acc;color:#fff;border:none;padding:2px 10px;border-radius:4px;font-size:11px;cursor:pointer;">← Local IDE</button>
          </div>
          <iframe src="https://github1s.com/yangdeqiu/yangdeqiu.github.io/blob/HEAD/README.md" style="flex:1;width:100%;border:none;background:#1e1e1e;" allow="clipboard-read; clipboard-write"></iframe>
        </div>
      `;
      body.querySelector('#vscode-mode-btn').addEventListener('click', () => { liveMode = false; draw(); });
      return;
    }

    const f = VSCODE_FILES[active];
    const numberedCode = f.isMd
      ? f.html
      : f.code.split('\n').map((line, i) => `<div style="display:flex;"><span style="width:34px;color:#858585;user-select:none;text-align:right;padding-right:14px;">${i + 1}</span><span>${escapeHtml(line) || ' '}</span></div>`).join('');

    body.innerHTML = `
      <div class="vscode-shell">
        <div class="vscode-topbar">
          <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#cccccc;">
            <img src="assets/themes/Yaru/apps/vscode.png" style="width:16px;height:16px;" alt="">
            <span>File &nbsp; Edit &nbsp; View</span>
          </div>
          <div class="vscode-search-pill">🔍 yangdeqiu/yangdeqiu.github.io</div>
          <button id="vscode-mode-btn" style="background:#3c3c3c;color:#dcdcdc;border:1px solid #555;padding:2px 9px;border-radius:4px;font-size:11px;cursor:pointer;" title="Try GitHub1s iframe">🌐 GitHub1s</button>
        </div>
        <div class="vscode-main">
          <div class="vscode-activitybar">
            <div class="vscode-act-icon active" title="Explorer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <div class="vscode-act-icon" title="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <div class="vscode-act-icon" title="Source Control">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg>
            </div>
            <div class="vscode-act-icon" title="Extensions">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            </div>
          </div>
          <div class="vscode-explorer">
            <div class="vscode-exp-header">EXPLORER</div>
            <div class="vscode-exp-root">▾ YANGDEQIU.GITHUB.IO</div>
            <div class="vscode-file" style="opacity:0.7;">▸ .github</div>
            <div class="vscode-file" style="opacity:0.7;">▸ assets</div>
            ${keys.map(k => `<div class="vscode-file ${k === active ? 'active' : ''}" data-file="${k}">${VSCODE_FILES[k].icon} ${k}</div>`).join('')}
          </div>
          <div class="vscode-editor-pane">
            <div class="vscode-tabs">
              <div class="vscode-tab">${f.icon} ${active} <span style="opacity:0.6;margin-left:6px;">×</span></div>
              <a href="https://github.com/yangdeqiu/yangdeqiu.github.io" target="_blank" rel="noopener" style="color:#9cdcfe;font-size:11.5px;padding-right:12px;text-decoration:none;">↗ GitHub</a>
            </div>
            <div class="vscode-breadcrumb">yangdeqiu.github.io › ${active}</div>
            <div class="vscode-editor ${f.isMd ? 'vscode-md' : ''}">${numberedCode}</div>
          </div>
        </div>
        <div class="vscode-statusbar">
          <span>🌿 main &nbsp;&nbsp; ⊗ 0 &nbsp; ⚠ 0</span>
          <span>UTF-8 &nbsp;&nbsp; ${f.lang}</span>
        </div>
      </div>
    `;
    body.querySelector('#vscode-mode-btn').addEventListener('click', () => { liveMode = true; draw(); });
    body.querySelectorAll('.vscode-file[data-file]').forEach(el => {
      el.addEventListener('click', () => { active = el.dataset.file; draw(); });
    });
  };
  draw();
}

/* ---------- Activities Overlay ---------- */
function openActivities() {
  const overlay = document.getElementById('activities-overlay');
  overlay.classList.toggle('open');
  if (overlay.classList.contains('open')) {
    const input = document.getElementById('activities-search');
    input.value = '';
    input.placeholder = t('search_placeholder');
    renderActivitiesGrid('');
    setTimeout(() => input.focus(), 50);
  }
}

function closeActivities() {
  document.getElementById('activities-overlay').classList.remove('open');
}

function renderActivitiesGrid(query) {
  const apps = [
    { id: 'about', label: t('app_about'), img: 'assets/themes/Yaru/system/user-home.png' },
    { id: 'experience', label: t('icon_exp'), img: 'assets/themes/Yaru/system/folder.png' },
    { id: 'projects', label: t('icon_projects'), img: 'assets/themes/Yaru/system/folder.png' },
    { id: 'skills', label: t('icon_skills'), img: 'assets/themes/Yaru/system/folder.png' },
    { id: 'contact', label: t('icon_contact'), img: 'assets/themes/Yaru/apps/gedit.png' },
    { id: 'terminal', label: 'Terminal', img: 'assets/themes/Yaru/apps/bash.png' },
    { id: 'settings', label: t('app_settings'), img: 'assets/themes/Yaru/apps/gnome-control-center.png' },
    { id: 'chrome', label: 'Google Chrome', img: 'assets/themes/Yaru/apps/chrome.png' },
    { id: 'vscode', label: 'Visual Studio Code', img: 'assets/themes/Yaru/apps/vscode.png' },
    { id: 'trash', label: t('app_trash'), img: 'assets/themes/Yaru/system/user-trash-full.png' }
  ];
  const q = query.trim().toLowerCase();
  const filtered = apps.filter(a => a.label.toLowerCase().includes(q) || a.id.includes(q));
  const grid = document.getElementById('activities-grid');
  grid.innerHTML = filtered.map(a => `
    <div class="activities-app" data-app="${a.id}">
      <img src="${a.img}" alt="${a.label}">
      <span>${a.label}</span>
    </div>
  `).join('');
  grid.querySelectorAll('.activities-app').forEach(el => {
    el.addEventListener('click', () => openApp(el.dataset.app));
  });
}

/* ---------- Language Switching ---------- */
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('sys-lang-badge').textContent = lang === 'zh' ? '中文' : 'EN';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  updateClock();
  openWindows.forEach((win, appId) => {
    const cfg = getAppConfig(appId);
    if (cfg) win.querySelector('.window-title').textContent = t(cfg.titleKey);
    if (appId !== 'terminal') {
      renderWindowBody(appId, win, win.dataset.tab || 'about');
    }
  });
  renderPrintResume();
}

/* ---------- Print Resume ---------- */
function renderPrintResume() {
  const el = document.getElementById('print-resume');
  const L = currentLang;
  el.innerHTML = `
    <h1 style="font-size:22px;margin-bottom:4px;">${RESUME_DATA.profile.name[L]}</h1>
    <p style="margin-bottom:8px;">${RESUME_DATA.profile.role[L]} | ${RESUME_DATA.contact.phone} | ${RESUME_DATA.contact.email}</p>
    <hr style="margin:10px 0;"/>
    <h2 style="font-size:15px;margin:8px 0 4px;">${L === 'zh' ? '教育与工作履历' : 'Education & Experience'}</h2>
    <p><b>${RESUME_DATA.education.school[L]}</b> — ${RESUME_DATA.education.degree[L]}</p>
    ${RESUME_DATA.experience.map(e => `<p style="margin-top:6px;"><b>${e.period} | ${e.company[L]}</b> (${e.role[L]})<br/>${e.desc[L]}</p>`).join('')}
    <h2 style="font-size:15px;margin:12px 0 4px;">${L === 'zh' ? '核心项目' : 'Core Projects'}</h2>
    ${RESUME_DATA.projects.map(p => `<p style="margin-top:6px;"><b>${p.title[L]}</b> (${p.time})<br/>${p.desc[L]}</p>`).join('')}
  `;
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  updateClock();
  setInterval(updateClock, 15000);

  // Top bar & Menus
  document.getElementById('activities-btn').addEventListener('click', openActivities);
  document.getElementById('show-apps-btn').addEventListener('click', openActivities);
  document.getElementById('lang-toggle').addEventListener('click', () => setLanguage(currentLang === 'zh' ? 'en' : 'zh'));

  const sysMenu = document.getElementById('system-menu');
  document.getElementById('system-status-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    sysMenu.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#system-menu') && !e.target.closest('#system-status-btn')) {
      sysMenu.classList.remove('open');
    }
  });

  document.getElementById('sys-lang-row').addEventListener('click', () => {
    setLanguage(currentLang === 'zh' ? 'en' : 'zh');
  });
  document.getElementById('sys-settings-row').addEventListener('click', () => {
    sysMenu.classList.remove('open');
    openApp('settings');
  });
  document.getElementById('sys-print-row').addEventListener('click', () => {
    sysMenu.classList.remove('open');
    window.print();
  });
  document.getElementById('sys-about-row').addEventListener('click', () => {
    sysMenu.classList.remove('open');
    openApp('about', 'about');
  });

  // Activities Search
  document.getElementById('activities-search').addEventListener('input', (e) => {
    renderActivitiesGrid(e.target.value);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeActivities();
  });
  document.getElementById('activities-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'activities-overlay') closeActivities();
  });

  // Dock clicks
  document.querySelectorAll('.dock-item[data-app]').forEach(btn => {
    btn.addEventListener('click', () => {
      const appId = btn.dataset.app;
      const win = openWindows.get(appId);
      if (win && !win.classList.contains('minimized') && btn.classList.contains('focused')) {
        win.classList.add('minimized');
        syncDockState();
      } else {
        openApp(appId);
      }
    });
  });

  // Desktop Icons: single click select, double click launch
  const icons = document.querySelectorAll('.desktop-icon');
  document.getElementById('desktop').addEventListener('click', (e) => {
    if (!e.target.closest('.desktop-icon')) {
      icons.forEach(i => i.classList.remove('selected'));
    }
  });
  icons.forEach(icon => {
    icon.addEventListener('click', (e) => {
      e.stopPropagation();
      icons.forEach(i => i.classList.remove('selected'));
      icon.classList.add('selected');
    });
    icon.addEventListener('dblclick', () => {
      if (icon.dataset.launch) openApp(icon.dataset.launch);
      else if (icon.dataset.url) window.open(icon.dataset.url, '_blank', 'noopener');
    });
  });

  // Open default "About Yang Deqiu" window on startup
  renderPrintResume();
  openApp('about', 'about');
});
