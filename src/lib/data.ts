export interface Award {
  tier: 'national' | 'provincial' | 'school';
  featured?: boolean;
  rank: string;
  name: string;
  projectLink?: string;
  competition: string;
  competitionLink?: string;
  date: string;
}

export interface Publication {
  title: string;
  authors: string;
  correspondingAuthor?: string;
  venue: string;
  year: number;
  link?: string;
  resources?: { label: string; href: string }[];
  status: 'published' | 'preprint' | 'accepted' | 'poster';
  listOnAcceptance?: boolean;
}

export interface NewsItem {
  tag: 'publication' | 'award' | 'scholarship' | 'activity';
  highlight?: boolean;
  badge?: string;
  date: string;
  title: string;
  titleLink?: string;
  description: string;
  descriptionLink?: string;
}

export interface ProfileData {
  name: string;
  introduction: string;
  school: string;
  undergraduate: string;
  undergraduateMajor: string;
  major: string;
  status: string;
  advisorHeader: string;
  advisor: string;
  advisorLink: string;
  awardsHeader: string;
  publicationsHeader: string;
  newsHeader: string;
  awards: Award[];
  publications: Publication[];
  news: NewsItem[];
  social: {
    github: string;
    email: string;
    twitter: string;
    xiaohongshu: string;
    bilibili: string;
    scholar: string;
  };
}

const retrap: Publication = {
  title: 'What Is Left After the Fire: The ReTrap Algorithmic Complexity Attack on DNSSEC via Multiple DNS Mechanisms',
  authors: 'Zuyao Xu, Xiang Li',
  correspondingAuthor: 'Xiang Li',
  venue: 'NDSS 2027',
  year: 2027,
  status: 'accepted',
  listOnAcceptance: true,
};

export const profileData: ProfileData = {
  "name": "许祖耀",
  "introduction": "我是许祖耀，南开大学网络空间安全专业硕士研究生，师从李想老师。我的研究聚焦 DNS 与互联网基础设施安全、互联网测量，以及大语言模型与智能体安全。",
  "school": "南开大学",
  "undergraduate": "中国石油大学（华东）",
  "undergraduateMajor": "计算机科学与技术",
  "major": "网络空间安全",
  "status": "2025级硕士研究生",
  "advisorHeader": "导师",
  "advisor": "李想",
  "advisorLink": "https://lixiang521.com/",
  "awardsHeader": "获奖经历",
  "publicationsHeader": "学术发表",
  "newsHeader": "最新动态",
  "social": {
    "github": "https://github.com/tochusc",
    "email": "mailto:xuzuyao@mail.nankai.edu.cn",
    "twitter": "https://x.com/xu_zu_yao",
    "xiaohongshu": "https://www.xiaohongshu.com/user/profile/61c9e9da000000001000629a",
    "bilibili": "https://space.bilibili.com/10478211",
    "scholar": "https://scholar.google.com/citations?user=Q1bu9LoAAAAJ&hl=en"
  },
  "publications": [
    retrap,
    {
      "title": "Ollama in the Wild: A Longitudinal Measurement of Exposed Ollama LLM Endpoints at Internet Scale",
      "authors": "Zuyao Xu, Xiang Li, Yuqi Qiu, Lu Sun",
      "venue": "ACM IMC 2026",
      "year": 2026,
      "status": "published",
      "link": "https://arxiv.org/abs/2609.07115",
      "resources": [
        {
          "label": "PDF",
          "href": "https://arxiv.org/pdf/2609.07115"
        },
        {
          "label": "DOI",
          "href": "https://doi.org/10.1145/3777912.3839823"
        }
      ]
    },
    {
      "title": "RebirthDay Attack: Reviving DNS Cache Poisoning with the Birthday Paradox",
      "authors": "Xiang Li, Mingming Zhang, Zuyao Xu et al.",
      "venue": "ACM CCS 2025",
      "year": 2025,
      "link": "https://doi.org/10.1145/3719027.3744832",
      "status": "published",
      "resources": [
        {
          "label": "PDF",
          "href": "https://lixiang521.com/publication/ccs25/ccs2025-rebirthday-li.pdf"
        }
      ]
    },
    {
      "title": "GhostCite: A Large-Scale Analysis of Citation Validity in the Age of Large Language Models",
      "authors": "Zuyao Xu, Yuqi Qiu, Lu Sun, Fasheng Miao et al.",
      "venue": "IEEE S&P 2026 Poster · CCF-NSS 2026 Poster",
      "year": 2026,
      "link": "https://arxiv.org/abs/2602.06718",
      "status": "poster",
      "resources": [
        {
          "label": "PDF",
          "href": "https://arxiv.org/pdf/2602.06718"
        },
        {
          "label": "Poster PDF",
          "href": "https://sp2026.ieee-security.org/downloads/posters/sp2026posters-final61.pdf"
        }
      ]
    },
    {
      "title": "Agent Transfer Protocol: Server-Mediated Authentication and Messaging for Agent-to-Agent Communication",
      "authors": "Xiang Li, Yuqi Qiu, Zuyao Xu, Lu Sun, Fasheng Miao, Fubin Wu, Haixin Duan, Zheli Liu",
      "venue": "ACM IMC 2026 Poster · CCF-NSS 2026 Poster",
      "year": 2026,
      "status": "poster",
      "link": "https://doi.org/10.1145/3777912.3847607",
      "resources": [
        {
          "label": "arXiv PDF",
          "href": "https://arxiv.org/pdf/2610.38398"
        },
        {
          "label": "arXiv",
          "href": "https://arxiv.org/abs/2610.38398"
        }
      ]
    },
    {
      "title": "Proof-of-Agentness: Towards Verifying Agents on the Web",
      "authors": "Zuyao Xu, Xiang Li",
      "venue": "arXiv",
      "year": 2026,
      "status": "preprint",
      "link": "https://arxiv.org/abs/2610.35288",
      "resources": [
        {
          "label": "PDF",
          "href": "https://arxiv.org/pdf/2610.35288"
        }
      ]
    },
    {
      "title": "CAIRN: Dynamic Fact-Intent DAGs for Multi-Agent Exploration",
      "authors": "Zuyao Xu, Yuyang Jia, Junwei Guan, Xiang Li, Kaiwen Shen, Zhiqiang Dong",
      "venue": "arXiv",
      "year": 2026,
      "link": "https://arxiv.org/abs/2609.32700",
      "resources": [
        {
          "label": "PDF",
          "href": "https://arxiv.org/pdf/2609.32700"
        }
      ],
      "status": "preprint"
    }
  ],
  "awards": [
    {
      "featured": true,
      "tier": "national",
      "rank": "赛道亚军（一等奖）",
      "name": "智能化漏洞环境复现专项赛",
      "competition": "DataCon 2026 大数据安全分析竞赛",
      "competitionLink": "https://mp.weixin.qq.com/s/HueWsGVuJwdnwF_EDDoo7w",
      "date": "2026-12"
    },
    {
      "featured": true,
      "tier": "national",
      "rank": "国家奖学金",
      "name": "本科生国家奖学金（￥10,000 · 专业 2/120）",
      "competition": "中国石油大学（华东）",
      "date": "2024-11"
    },
    {
      "featured": true,
      "tier": "national",
      "rank": "国家级一等奖",
      "name": "基于文心大模型的第二课堂智能数据分析平台",
      "projectLink": "https://www.bilibili.com/video/BV15MvLejEt5",
      "competition": "中国大学生计算机设计大赛（软件应用与开发赛道）",
      "competitionLink": "https://jsjds.blcu.edu.cn/",
      "date": "2024-07"
    },
    {
      "featured": true,
      "tier": "national",
      "rank": "赛道优胜 · 二等奖",
      "name": "DAF 漏洞利用挑战赛",
      "competition": "GeekCon 2025 安全极客大赛",
      "date": "2025-10"
    },
    {
      "featured": true,
      "tier": "national",
      "rank": "国家级二等奖",
      "name": "\"通慧智教\"——有温度，有感情的个性化教学平台",
      "projectLink": "https://www.bilibili.com/video/BV1UDWzeyEBB/",
      "competition": "第13届\"中国软件杯\"大学生软件设计大赛（A5赛道）",
      "competitionLink": "https://www.cnsoftbei.com/",
      "date": "2024-08"
    },
    {
      "tier": "national",
      "rank": "三等奖 · 第 20 名",
      "name": "互联网威胁分析赛道",
      "competition": "DataCon 2025 大数据安全分析竞赛",
      "date": "2025-11"
    },
    {
      "tier": "national",
      "rank": "三等奖",
      "name": "大数据安全分析竞赛",
      "competition": "DataCon 2024",
      "date": "2024-12"
    },
    {
      "tier": "national",
      "rank": "国家级三等奖",
      "name": "基于多模态分析的心理健康群防教育系统",
      "competition": "中国高校计算机大赛-网络技术挑战赛（A1创意赛道）",
      "competitionLink": "https://net.c4best.cn/",
      "date": "2024-09"
    },
    {
      "tier": "national",
      "rank": "国家级三等奖",
      "name": "深度学习风力发电实时预测系统",
      "projectLink": "https://www.bilibili.com/video/BV1kG411d7Zr/",
      "competition": "第13届\"中国软件杯\"大学生软件设计大赛",
      "competitionLink": "https://www.cnsoftbei.com/",
      "date": "2023-07"
    },
    {
      "tier": "national",
      "rank": "国际二等奖（H 奖）",
      "name": "MCM Problem B：搜索潜水艇",
      "competition": "美国大学生数学建模大赛",
      "competitionLink": "https://www.comap.com/contests",
      "date": "2024-05"
    },
    {
      "tier": "provincial",
      "rank": "市级二等奖",
      "name": "网络安全实战技能竞赛",
      "competition": "天津市滨海新区",
      "date": "2025-09"
    },
    {
      "tier": "provincial",
      "rank": "省级一等奖",
      "name": "B题多波束测线问题",
      "competition": "全国大学生数学建模竞赛",
      "competitionLink": "http://www.mcm.edu.cn/",
      "date": "2023-09"
    },
    {
      "tier": "provincial",
      "rank": "华东赛区二等奖",
      "name": "SDN运维管理系统",
      "competition": "中国高校计算机大赛-网络技术挑战赛（BEP-4赛道）",
      "date": "2023-06"
    },
    {
      "tier": "school",
      "rank": "校级奖学金",
      "name": "2023-2024 突出成绩奖学金",
      "competition": "中国石油大学（华东）",
      "date": "2024-12"
    },
    {
      "tier": "school",
      "rank": "校级奖学金",
      "name": "2023-2024 卓越之星奖学金",
      "competition": "中国石油大学（华东）",
      "date": "2024-12"
    },
    {
      "tier": "school",
      "rank": "校级奖学金",
      "name": "2023-2024 科技创新奖学金",
      "competition": "中国石油大学（华东）",
      "date": "2024-10"
    }
  ],
  "news": [
    {
      "tag": "award",
      "highlight": true,
      "badge": "一等奖",
      "date": "2026-12",
      "title": "DataCon 2026 智能化漏洞环境复现专项赛亚军",
      "description": "我们构建了多智能体调度系统，并行处理多道赛题，在隔离容器中自动验证漏洞复现结果。",
      "titleLink": "https://mp.weixin.qq.com/s/HueWsGVuJwdnwF_EDDoo7w"
    },
    {
      "tag": "publication",
      "highlight": true,
      "badge": "NDSS 2027",
      "date": "2026-12",
      "title": "ReTrap 获 NDSS 2027 录用",
      "description": "我们在 6 款主流 DNS 解析器上评估了不同 DNS 机制对 DNSSEC 验证开销的影响。"
    },
    {
      "tag": "publication",
      "badge": "预印本",
      "date": "2026-10-28",
      "title": "ATP 通信架构论文发布于 arXiv",
      "description": "面向 Agentic Web 的跨组织通信架构与原型评估。",
      "titleLink": "https://arxiv.org/abs/2610.38398"
    },
    {
      "tag": "publication",
      "badge": "预印本",
      "date": "2026-10-26",
      "title": "Proof-of-Agentness 发布于 arXiv",
      "description": "探索 Web 服务如何验证访问者是否为 AI 智能体。",
      "titleLink": "https://arxiv.org/abs/2610.35288"
    },
    {
      "tag": "publication",
      "highlight": true,
      "badge": "CVE",
      "date": "2026-09-16",
      "title": "CVE-2026-19668 获 ISC 官方致谢",
      "descriptionLink": "https://kb.isc.org/docs/cve-2026-19668",
      "description": "BIND 9 DNSSEC 处理资源耗尽漏洞，CVSS 3.1：5.3（中危）；与李想共同获 ISC 署名致谢。"
    },
    {
      "tag": "publication",
      "badge": "海报",
      "date": "2026-09",
      "title": "ATP 获 IMC 2026 Poster 录用",
      "description": "智能体间认证与消息通信协议。",
      "titleLink": "https://doi.org/10.1145/3777912.3847607"
    },
    {
      "tag": "publication",
      "highlight": true,
      "badge": "ACM IMC 2026",
      "date": "2026-08",
      "title": "Ollama in the Wild 获 IMC 2026 录用",
      "description": "开放 Ollama 端点的长期互联网测量。",
      "titleLink": "https://arxiv.org/abs/2609.07115"
    },
    {
      "tag": "activity",
      "badge": "IETF",
      "date": "2026-07",
      "title": "参加 IETF 126 Hackathon",
      "description": "7 月 18–19 日在维也纳参加 ATP 演示项目，围绕智能体间认证与消息通信开展实践。",
      "descriptionLink": "https://wiki.ietf.org/en/meeting/126/hackathon#demo-of-agent-transfer-protocol-server-mediated-messaging-for-the-internet-of-agents"
    },
    {
      "tag": "publication",
      "badge": "海报",
      "date": "2026-07",
      "title": "GhostCite 与 ATP 获 CCF-NSS Poster 录用",
      "description": "围绕引用可信性与智能体通信开展研究。"
    },
    {
      "tag": "publication",
      "badge": "IETF 草案",
      "date": "2026-06",
      "title": "共同撰写 ATP 互联网草案",
      "description": "个人草案 draft-li-atp-02，提出基于 DNS 的服务发现、身份认证与智能体消息通信机制。",
      "descriptionLink": "https://datatracker.ietf.org/doc/draft-li-atp/02/"
    },
    {
      "tag": "publication",
      "badge": "海报",
      "date": "2026-04",
      "title": "GhostCite 获 IEEE S&P 2026 Poster 录用",
      "description": "大语言模型时代的引用有效性分析。",
      "titleLink": "https://sp2026.ieee-security.org/posters.html#collapse-26"
    },
    {
      "tag": "award",
      "highlight": true,
      "badge": "ACSAC 2025",
      "date": "2025-12",
      "title": "XMap 获 ACSAC 2025 成果影响力奖第二名",
      "description": "高速互联网尺度 IPv4 / IPv6 网络扫描工具。",
      "titleLink": "https://arxiv.org/abs/2602.09333"
    },
    {
      "tag": "publication",
      "highlight": true,
      "badge": "CVE",
      "date": "2025-10",
      "title": "CVE-2025-8677 获 ISC 官方致谢",
      "description": "BIND 9 DNSKEY 处理资源耗尽漏洞，CVSS 3.1：7.5。",
      "descriptionLink": "https://kb.isc.org/docs/cve-2025-8677"
    }
  ]
};

export const profileDataEn: ProfileData = {
  "name": "Zuyao Xu",
  "introduction": "I am Zuyao Xu, a master’s student in Cybersecurity at Nankai University, advised by Xiang Li. My research focuses on DNS and Internet infrastructure security, Internet measurement, and LLM and agent security.",
  "school": "Nankai University",
  "undergraduate": "China University of Petroleum (East China)",
  "undergraduateMajor": "Computer Science and Technology",
  "major": "Cyber Security",
  "status": "Master’s student · Class of 2025",
  "advisorHeader": "Advisor",
  "advisor": "Xiang Li",
  "advisorLink": "https://lixiang521.com/",
  "awardsHeader": "Awards",
  "publicationsHeader": "Publications",
  "newsHeader": "Recent News",
  "social": {
    "github": "https://github.com/tochusc",
    "email": "mailto:xuzuyao@mail.nankai.edu.cn",
    "twitter": "https://x.com/xu_zu_yao",
    "xiaohongshu": "https://www.xiaohongshu.com/user/profile/61c9e9da000000001000629a",
    "bilibili": "https://space.bilibili.com/10478211",
    "scholar": "https://scholar.google.com/citations?user=Q1bu9LoAAAAJ&hl=en"
  },
  "publications": [
    retrap,
    {
      "title": "Ollama in the Wild: A Longitudinal Measurement of Exposed Ollama LLM Endpoints at Internet Scale",
      "authors": "Zuyao Xu, Xiang Li, Yuqi Qiu, Lu Sun",
      "venue": "ACM IMC 2026",
      "year": 2026,
      "status": "published",
      "link": "https://arxiv.org/abs/2609.07115",
      "resources": [
        {
          "label": "PDF",
          "href": "https://arxiv.org/pdf/2609.07115"
        },
        {
          "label": "DOI",
          "href": "https://doi.org/10.1145/3777912.3839823"
        }
      ]
    },
    {
      "title": "RebirthDay Attack: Reviving DNS Cache Poisoning with the Birthday Paradox",
      "authors": "Xiang Li, Mingming Zhang, Zuyao Xu et al.",
      "venue": "ACM CCS 2025",
      "year": 2025,
      "link": "https://doi.org/10.1145/3719027.3744832",
      "status": "published",
      "resources": [
        {
          "label": "PDF",
          "href": "https://lixiang521.com/publication/ccs25/ccs2025-rebirthday-li.pdf"
        }
      ]
    },
    {
      "title": "GhostCite: A Large-Scale Analysis of Citation Validity in the Age of Large Language Models",
      "authors": "Zuyao Xu, Yuqi Qiu, Lu Sun, Fasheng Miao et al.",
      "venue": "IEEE S&P 2026 Poster · CCF-NSS 2026 Poster",
      "year": 2026,
      "link": "https://arxiv.org/abs/2602.06718",
      "status": "poster",
      "resources": [
        {
          "label": "PDF",
          "href": "https://arxiv.org/pdf/2602.06718"
        },
        {
          "label": "Poster PDF",
          "href": "https://sp2026.ieee-security.org/downloads/posters/sp2026posters-final61.pdf"
        }
      ]
    },
    {
      "title": "Agent Transfer Protocol: Server-Mediated Authentication and Messaging for Agent-to-Agent Communication",
      "authors": "Xiang Li, Yuqi Qiu, Zuyao Xu, Lu Sun, Fasheng Miao, Fubin Wu, Haixin Duan, Zheli Liu",
      "venue": "ACM IMC 2026 Poster · CCF-NSS 2026 Poster",
      "year": 2026,
      "status": "poster",
      "link": "https://doi.org/10.1145/3777912.3847607",
      "resources": [
        {
          "label": "arXiv PDF",
          "href": "https://arxiv.org/pdf/2610.38398"
        },
        {
          "label": "arXiv",
          "href": "https://arxiv.org/abs/2610.38398"
        }
      ]
    },
    {
      "title": "Proof-of-Agentness: Towards Verifying Agents on the Web",
      "authors": "Zuyao Xu, Xiang Li",
      "venue": "arXiv",
      "year": 2026,
      "status": "preprint",
      "link": "https://arxiv.org/abs/2610.35288",
      "resources": [
        {
          "label": "PDF",
          "href": "https://arxiv.org/pdf/2610.35288"
        }
      ]
    },
    {
      "title": "CAIRN: Dynamic Fact-Intent DAGs for Multi-Agent Exploration",
      "authors": "Zuyao Xu, Yuyang Jia, Junwei Guan, Xiang Li, Kaiwen Shen, Zhiqiang Dong",
      "venue": "arXiv",
      "year": 2026,
      "link": "https://arxiv.org/abs/2609.32700",
      "resources": [
        {
          "label": "PDF",
          "href": "https://arxiv.org/pdf/2609.32700"
        }
      ],
      "status": "preprint"
    }
  ],
  "awards": [
    {
      "featured": true,
      "tier": "national",
      "rank": "Track Runner-up (First Prize)",
      "name": "AI-Assisted Vulnerability Reproduction Challenge",
      "competition": "DataCon 2026",
      "competitionLink": "https://mp.weixin.qq.com/s/HueWsGVuJwdnwF_EDDoo7w",
      "date": "2026-12"
    },
    {
      "featured": true,
      "tier": "national",
      "rank": "National Scholarship",
      "name": "National Scholarship (￥10,000 · Rank 2/120)",
      "competition": "China University of Petroleum (East China)",
      "date": "2024-11"
    },
    {
      "featured": true,
      "tier": "national",
      "rank": "National First Prize",
      "name": "Second Classroom Intelligent Data Analysis Platform Based on Wenxin LLM",
      "projectLink": "https://www.bilibili.com/video/BV15MvLejEt5",
      "competition": "16th China Collegiate Computing Competition (Software Application)",
      "competitionLink": "https://jsjds.blcu.edu.cn/",
      "date": "2024-07"
    },
    {
      "featured": true,
      "tier": "national",
      "rank": "Track winner (Second Prize)",
      "name": "DAF Vulnerability & Exploitation Challenge",
      "competition": "GeekCon 2025",
      "date": "2025-10"
    },
    {
      "featured": true,
      "tier": "national",
      "rank": "National Second Prize",
      "name": "\"TongHui ZhiJiao\" - Personalized Teaching Platform with Temperature and Emotion",
      "projectLink": "https://www.bilibili.com/video/BV1UDWzeyEBB/",
      "competition": "13th \"China Software Cup\" Software Design Competition (Track A5)",
      "competitionLink": "https://www.cnsoftbei.com/",
      "date": "2024-08"
    },
    {
      "tier": "national",
      "rank": "Third Prize · 20th place",
      "name": "Internet Threat Analysis",
      "competition": "DataCon 2025",
      "date": "2025-11"
    },
    {
      "tier": "national",
      "rank": "Third Prize",
      "name": "Big Data Security Analysis Competition",
      "competition": "DataCon 2024",
      "date": "2024-12"
    },
    {
      "tier": "national",
      "rank": "National Third Prize",
      "name": "Mental Health Education System Based on Multi-modal Analysis",
      "competition": "2024 China Collegiate Computing Competition - Network Technology Challenge",
      "competitionLink": "https://net.c4best.cn/",
      "date": "2024-09"
    },
    {
      "tier": "national",
      "rank": "National Third Prize",
      "name": "Real-time Wind Power Prediction with Deep Learning",
      "projectLink": "https://www.bilibili.com/video/BV1kG411d7Zr/",
      "competition": "13th China Software Cup Software Design Competition",
      "competitionLink": "https://www.cnsoftbei.com/",
      "date": "2023-07"
    },
    {
      "tier": "national",
      "rank": "Honorable Mention",
      "name": "MCM Problem B: Searching for Submarines",
      "competition": "Mathematical Contest in Modeling",
      "competitionLink": "https://www.comap.com/contests",
      "date": "2024-05"
    },
    {
      "tier": "provincial",
      "rank": "Second Prize",
      "name": "Cybersecurity Practical Skills Competition",
      "competition": "Tianjin Binhai New Area",
      "date": "2025-09"
    },
    {
      "tier": "provincial",
      "rank": "Provincial First Prize",
      "name": "Problem B: Multi-beam Sounding",
      "competition": "National Mathematical Modeling Contest",
      "competitionLink": "http://www.mcm.edu.cn/",
      "date": "2023-09"
    },
    {
      "tier": "provincial",
      "rank": "East China Second Prize",
      "name": "SDN Operations and Maintenance System",
      "competition": "China Collegiate Computing Competition — Network Technology Challenge (BEP-4)",
      "date": "2023-06"
    },
    {
      "tier": "school",
      "rank": "School Scholarship",
      "name": "2023-2024 Outstanding Achievement Scholarship",
      "competition": "China University of Petroleum (East China)",
      "date": "2024-12"
    },
    {
      "tier": "school",
      "rank": "School Scholarship",
      "name": "2023-2024 Star of Excellence Scholarship",
      "competition": "China University of Petroleum (East China)",
      "date": "2024-12"
    },
    {
      "tier": "school",
      "rank": "University Scholarship",
      "name": "2023–2024 Science and Technology Innovation Scholarship",
      "competition": "China University of Petroleum (East China)",
      "date": "2024-10"
    }
  ],
  "news": [
    {
      "tag": "award",
      "highlight": true,
      "badge": "First Prize",
      "date": "2026-12",
      "title": "Runner-up in the DataCon 2026 Vulnerability Reproduction Challenge",
      "description": "We built a multi-agent scheduler to run tasks in parallel and automatically verified the results in isolated containers.",
      "titleLink": "https://mp.weixin.qq.com/s/HueWsGVuJwdnwF_EDDoo7w"
    },
    {
      "tag": "publication",
      "highlight": true,
      "badge": "NDSS 2027",
      "date": "2026-12",
      "title": "ReTrap accepted to NDSS 2027",
      "description": "We studied how DNS mechanisms affect the cost of DNSSEC validation across six widely used resolvers."
    },
    {
      "tag": "publication",
      "badge": "Preprint",
      "date": "2026-10-28",
      "title": "ATP communication architecture preprint on arXiv",
      "description": "Cross-organization communication architecture and prototype evaluation for the Agentic Web.",
      "titleLink": "https://arxiv.org/abs/2610.38398"
    },
    {
      "tag": "publication",
      "badge": "Preprint",
      "date": "2026-10-26",
      "title": "Proof-of-Agentness preprint on arXiv",
      "description": "Investigating how Web services can obtain evidence that a client is an AI agent.",
      "titleLink": "https://arxiv.org/abs/2610.35288"
    },
    {
      "tag": "publication",
      "highlight": true,
      "badge": "CVE",
      "date": "2026-09-16",
      "title": "ISC acknowledges CVE-2026-19668 report",
      "descriptionLink": "https://kb.isc.org/docs/cve-2026-19668",
      "description": "BIND 9 resource exhaustion through DNSSEC processing; CVSS 3.1: 5.3 (Medium). Jointly acknowledged by ISC with Xiang Li."
    },
    {
      "tag": "publication",
      "badge": "Poster",
      "date": "2026-09",
      "title": "ATP accepted to IMC 2026 Posters",
      "description": "Agent-to-agent authentication and messaging.",
      "titleLink": "https://doi.org/10.1145/3777912.3847607"
    },
    {
      "tag": "publication",
      "highlight": true,
      "badge": "ACM IMC 2026",
      "date": "2026-08",
      "title": "Ollama in the Wild accepted to IMC 2026",
      "description": "Longitudinal measurement of exposed Ollama endpoints.",
      "titleLink": "https://arxiv.org/abs/2609.07115"
    },
    {
      "tag": "activity",
      "badge": "IETF",
      "date": "2026-07",
      "title": "Participated in IETF 126 Hackathon",
      "description": "Joined the ATP demo project in Vienna on July 18–19, exploring authentication and messaging between autonomous agents.",
      "descriptionLink": "https://wiki.ietf.org/en/meeting/126/hackathon#demo-of-agent-transfer-protocol-server-mediated-messaging-for-the-internet-of-agents"
    },
    {
      "tag": "publication",
      "badge": "Poster",
      "date": "2026-07",
      "title": "GhostCite and ATP accepted to CCF-NSS Posters",
      "description": "Research on citation validity and agent communication."
    },
    {
      "tag": "publication",
      "badge": "IETF Draft",
      "date": "2026-06",
      "title": "Co-authored the ATP Internet-Draft",
      "description": "Individual Internet-Draft draft-li-atp-02 proposes DNS-based service discovery, authentication, and messaging for autonomous agents.",
      "descriptionLink": "https://datatracker.ietf.org/doc/draft-li-atp/02/"
    },
    {
      "tag": "publication",
      "badge": "Poster",
      "date": "2026-04",
      "title": "GhostCite accepted to IEEE S&P 2026 Posters",
      "description": "A large-scale study of citation validity in the LLM era.",
      "titleLink": "https://sp2026.ieee-security.org/posters.html#collapse-26"
    },
    {
      "tag": "award",
      "highlight": true,
      "badge": "ACSAC 2025",
      "date": "2025-12",
      "title": "XMap receives ACSAC 2025 Artifacts Impact Award, 2nd place",
      "description": "Fast Internet-wide IPv4 and IPv6 Network Scanner.",
      "titleLink": "https://arxiv.org/abs/2602.09333"
    },
    {
      "tag": "publication",
      "highlight": true,
      "badge": "CVE",
      "date": "2025-10",
      "title": "ISC acknowledges CVE-2025-8677 report",
      "description": "BIND 9 resource exhaustion through DNSKEY handling; CVSS 3.1: 7.5.",
      "descriptionLink": "https://kb.isc.org/docs/cve-2025-8677"
    }
  ]
};
