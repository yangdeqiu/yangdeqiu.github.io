export type Lang = 'zh' | 'en';
export type LocalizedText = { zh: string; en: string };

export interface ExperienceItem {
  period: string;
  company: LocalizedText;
  role: LocalizedText;
  highlight?: boolean;
  desc: LocalizedText;
}

export interface SkillGroup {
  group: LocalizedText;
  items: string[];
}

export interface ProjectItem {
  cat: 'telecom' | 'arch' | 'bigdata';
  time: string;
  tag: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
  bullets: { zh: string[]; en: string[] };
  techs: string[];
}

export const I18N: Record<Lang, Record<string, string>> = {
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
    app_workday: '打工人的一天',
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
    win_vscode: 'Visual Studio Code',
    win_trash: '回收站',
    win_workday: '打工人的一天 · Workday Switch',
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
    app_workday: 'Workday Switch',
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
    win_vscode: 'Visual Studio Code',
    win_trash: 'Trash',
    win_workday: 'Workday Switch · 打工人的一天',
    copied: 'Copied to clipboard: ',
    search_placeholder: 'Type to search apps (e.g. terminal, projects, vscode)...',
    trash_empty: 'Trash is Empty',
    trash_hint: 'No deleted items. All 8+ years of architecture & engineering work are safely deployed.',
    restore: 'Restore',
    empty_trash: 'Empty'
  }
};

export const RESUME_DATA = {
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
      desc: {
        zh: '主导国家级工业互联网大数据平台建设，统筹存储底座 [hbds]、Spark 实时计算引擎 [job] 与分布式任务调度系统 [schedule]。',
        en: 'Led the Industrial Internet Big Data PaaS modules: heterogeneous storage [hbds], Spark real-time compute [job], and distributed scheduler [schedule].'
      }
    },
    {
      period: '2019.07 - 2021.07',
      company: { zh: '德特赛维技术有限公司', en: 'DeteTech Co., Ltd.' },
      role: { zh: '中级 Java 工程师', en: 'Java Engineer' },
      desc: {
        zh: '参与自主研发 DGIS 空间数图转换平台，负责核心结构设计与基于 Spark / HBase 的亿级空间数据切片渲染。',
        en: 'Core architecture & spatial computing for DGIS data-map platform, delivering Spark + HBase tiling for 100M+ geospatial records.'
      }
    },
    {
      period: '2018.08 - 2019.07',
      company: { zh: '四川久远银海软件股份有限公司', en: 'Sichuan Jiuyuan Yinhai Software' },
      role: { zh: '初级 Java 工程师', en: 'Junior Java Engineer' },
      desc: {
        zh: '参与上市企业核心医疗产品「银海三端 DRG 医保结算系统」研发，负责 Oracle 复杂存储过程与万级报表流式导出。',
        en: 'Developed core modules for the 3-tier DRG medical insurance settlement system, complex Oracle stored procedures, and streaming POI/ES exports.'
      }
    }
  ] as ExperienceItem[],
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
  ] as SkillGroup[],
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
        zh: ['抽象多运营商标准化插件 API；设计高频接口分布式令牌桶限流与 ELK 链路告警。'],
        en: ['Standardized carrier plugin APIs with distributed rate limiting and ELK observability.']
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
        zh: ['负责存储中枢 [hbds]、Spark 实时计算引擎 [job] 及高可靠分布式调度系统 [schedule]。'],
        en: ['Owned storage hub [hbds] (MySQL/HBase/Hive), Spark engine [job], and [schedule] DAG.']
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
        zh: ['基于 Spark 分布式预切片与 HBase 金字塔索引，实现亿级地理数据秒级缩放渲染。'],
        en: ['Implemented Spark distributed pre-tiling and HBase pyramid indexing for 100M+ map features.']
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
        zh: ['编写复杂 Oracle 存储过程与分析函数；结合 POI 与 ES 实现数万级病案报表高速导出。'],
        en: ['Authored complex Oracle stored procedures and high-speed POI + Elasticsearch report exports.']
      },
      techs: ['Oracle 复杂SQL', 'Elasticsearch', 'POI 报表', 'SSM']
    }
  ] as ProjectItem[],
  contact: {
    phone: '13330353043',
    email: '13330353043@163.com',
    wechat: '13330353043',
    blog: 'https://www.cnblogs.com/coder-ydq',
    leetcode: 'https://leetcode-cn.com/u/ydq-2',
    github: 'https://github.com/yangdeqiu',
    city: { zh: '重庆 / 成都 (随时到岗)', en: 'Chongqing / Chengdu (Immediate)' }
  }
};
