import type { Locale } from './routes'

type Link = { label: string; url: string }

export type PageText = {
  kicker: string
  title: string
  description: string
  actionLabel?: string
  actionUrl?: string
}

export type PageKey =
  | 'apps'
  | 'resources'
  | 'services'
  | 'pricing'
  | 'features'
  | 'partner'
  | 'becomePartner'
  | 'partnerList'
  | 'about'
  | 'careers'
  | 'contact'
  | 'download'
  | 'demo'
  | 'ticket'
  | 'invoice'
  | 'demand'
  | 'trialRequest'

export type PricingPlan = {
  key: 'free' | 'starter' | 'standard'
  name: string
  monthly: string
  yearly: string
  actionLabel: string
  featureKeys: string[]
}

export const pricingPlanFeatureKeys: Record<PricingPlan['key'], string[]> = {
  free: [
    'pricing-item-opensource',
    'pricing-item-free-docs',
    'pricing-item-community',
    'pricing-item-github',
  ],
  starter: [
    'pricing-item-includefree',
    'pricing-item-cancel-subscription',
    'pricing-item-7and24',
    'pricing-item-phone',
    'pricing-item-chat',
  ],
  standard: [
    'pricing-item-starter-add',
    'pricing-item-server-manager',
    'pricing-item-configuration',
    'pricing-item-upgrade',
    'pricing-item-ha',
    'pricing-item-security',
  ],
}

export const pricingFaqKeys = [
  'faq-pricing-need-pay-for-support',
  'faq-pricing-unsubscribed',
  'faq-pricing-freeversion-support',
  'faq-pricing-which-public-cloud-platforms',
  'faq-pricing-do-you-provide-invoice-and-contract',
  'faq-pricing-have-hosting',
  'faq-pricing-can-i-use-websoft9-on-my-private-cloud',
  'faq-pricing-have-not-internet',
]

export type HomeCopy = {
  hero: {
    eyebrow: string
    title: string
    description: string
    primary: Link
    secondary: Link
  }
  capabilitiesTitle: string
  capabilitiesDescription: string
  capabilities: { title: string; description: string }[]
  featuredTitle: string
  featuredDescription: string
  servicesTitle: string
  servicesDescription: string
  resourcesTitle: string
  resourcesDescription: string
  cta: {
    title: string
    description: string
    primary: Link
  }
}

export type AnnouncementCopy = {
  enabled: boolean
  label: string
  message: string
  linkLabel: string
  linkUrl: string
}

export type CustomersCopy = {
  kicker: string
  title: string
  description: string
  action: Link
  secondary: Link
  heroPanelLabel: string
  statsTitle: string
  logosTitle: string
  logosDescription: string
  storiesTitle: string
  storiesDescription: string
  featuredBadge: string
  readStory: string
  directoryTitle: string
  directoryDescription: string
  website: string
  ctaTitle: string
  ctaDescription: string
  ctaPrimary: Link
  ctaSecondary: Link
}

export type AwardsCopy = {
  kicker: string
  title: string
  description: string
  action: Link
  secondary: Link
  featuredLabel: string
  awardsTitle: string
  awardsDescription: string
  awardBadge: string
  qualificationsTitle: string
  qualificationsDescription: string
  qualificationBadge: string
  ctaTitle: string
  ctaDescription: string
  ctaPrimary: Link
  ctaSecondary: Link
}

export type CertificatesCopy = {
  kicker: string
  title: string
  description: string
  action: Link
  secondary: Link
  featuredLabel: string
  listTitle: string
  listDescription: string
  openImage: string
  featuresLink: string
  ctaTitle: string
  ctaDescription: string
  ctaPrimary: Link
  ctaSecondary: Link
}

export type SuccessStoriesCopy = {
  kicker: string
  title: string
  description: string
  listTitle: string
  listDescription: string
  readStory: string
  empty: string
  ctaTitle: string
  ctaDescription: string
  ctaPrimary: Link
  ctaSecondary: Link
}

export type EventsCopy = {
  kicker: string
  title: string
  description: string
  browseSchedule: string
  scheduleTitle: string
  emptyTitle: string
  emptyDescription: string
  archiveTitle: string
  readRecap: string
  recap: {
    year: string
    title: string
    description: string
  }
}

export type AboutCopy = {
  seoTitle: string
  kicker: string
  mission: string
  description: string
  storyLink: string
  belief: {
    kicker: string
    title: string
    paragraphs: string[]
    figureLabel: string
    people: string
    ai: string
    environment: string
    environmentItems: string[]
    outcome: string
  }
  story: {
    kicker: string
    title: string
    paragraphs: string[]
    question: string
  }
  officeAlt: string
  journey: {
    kicker: string
    title: string
    items: { period: string; title: string; body: string }[]
    link: string
  }
  recognition: {
    kicker: string
    title: string
    allLink: string
    openImage: string
  }
  culture: {
    kicker: string
    title: string
    intro: string
    principles: { title: string; body: string }[]
    link: string
  }
  contact: {
    title: string
    body: string
  }
}

export type SiteCopy = {
  description: string
  fallbackHeroTitle: string
  about: AboutCopy
  announcement: AnnouncementCopy
  customers: CustomersCopy
  awards: AwardsCopy
  certificates: CertificatesCopy
  successStories: SuccessStoriesCopy
  events: EventsCopy
  home: HomeCopy
  pages: Record<PageKey, PageText>
  pricingPlans: PricingPlan[]
  sectionLabels: {
    profile: string
    values: string
    milestones: string
    stats: string
    culture: string
    jobs: string
    contactChannels: string
    offices: string
    partnerTypes: string
    pricingIncludes: string
    pricingFaq: string
    capabilities: string
    planHint: string
  }
  formLinks: {
    ticket: string
    invoice: string
    partner: string
    demand: string
    trial: string
  }
}

export const siteCopy: Record<Locale, SiteCopy> = {
  'zh-CN': {
    description: 'Websoft9 是集中管理应用与基础设施的控制面板。',
    fallbackHeroTitle: '集中管理应用与基础设施的控制面板',
    announcement: {
      enabled: true,
      label: 'API / MCP / AI 助手',
      message: '通过控制台、API、MCP 或 AI 助手执行可重复的部署与运维操作。',
      linkLabel: '查看功能',
      linkUrl: '/features',
    },
    customers: {
      kicker: '客户案例',
      title: '与客户一起，把应用和基础设施管好',
      description:
        '从初创企业到全球 500 强，Websoft9 帮助不同规模的团队部署、连接并持续管理他们的应用与服务器。',
      action: { label: '查看客户故事', url: '#stories' },
      secondary: { label: '联系 Websoft9', url: '/contact-us' },
      heroPanelLabel: '部分客户与组织',
      statsTitle: '用服务赢得信任',
      logosTitle: '客户的共同选择',
      logosDescription: '我们的客户覆盖制造、科技、教育、金融、医疗与公共服务等领域。',
      storiesTitle: '客户故事',
      storiesDescription: '看看团队如何用 Websoft9 解决部署、迁移与日常运维问题。',
      featuredBadge: '精选案例',
      readStory: '阅读案例',
      directoryTitle: '客户与组织',
      directoryDescription: '部分使用 Websoft9 产品与服务的客户和组织。',
      website: '访问网站',
      ctaTitle: '也来分享你的故事',
      ctaDescription:
        '告诉我们你在运行哪些应用、遇到什么问题，我们看看 Websoft9 能帮上什么忙。',
      ctaPrimary: { label: '提交服务需求', url: '/demand' },
      ctaSecondary: { label: '浏览应用', url: '/apps' },
    },
    awards: {
      kicker: '荣誉与认可',
      title: '来自云平台与行业的认可',
      description:
        'Websoft9 与全球主流云平台保持长期合作，产品与服务获得来自云平台和客户的认可。',
      action: { label: '查看全部奖项', url: '#awards' },
      secondary: { label: '了解合作伙伴计划', url: '/partner' },
      featuredLabel: '精选荣誉',
      awardsTitle: '奖项与荣誉',
      awardsDescription: '来自云平台和行业活动的认可，见证了 Websoft9 在云原生应用交付领域的持续投入。',
      awardBadge: '奖项',
      qualificationsTitle: '资质证书',
      qualificationsDescription: '软件著作权与专利证书。',
      qualificationBadge: '资质',
      ctaTitle: '与 Websoft9 一起服务更多客户',
      ctaDescription: '了解合作伙伴计划，或与我们聊聊你的应用与基础设施环境。',
      ctaPrimary: { label: '成为合作伙伴', url: '/partner' },
      ctaSecondary: { label: '联系我们', url: '/contact-us' },
    },
    certificates: {
      kicker: '资质证书',
      title: '软件著作权与专利证书',
      description: 'Websoft9 持续投入产品研发，并取得软件著作权与专利证书。',
      action: { label: '查看证书', url: '#certificates' },
      secondary: { label: '了解 Websoft9', url: '/about-us' },
      featuredLabel: '企业资质',
      listTitle: '证书与资质',
      listDescription: '以下证书图片可点击查看原图。',
      openImage: '查看大图',
      featuresLink: '查看产品功能',
      ctaTitle: '需要了解资质或合规信息？',
      ctaDescription: '联系我们获取更多关于产品、服务与企业资质的信息。',
      ctaPrimary: { label: '联系我们', url: '/contact-us' },
      ctaSecondary: { label: '查看荣誉奖项', url: '/awards' },
    },
    successStories: {
      kicker: '客户故事',
      title: '看看客户如何用 Websoft9 管理应用与基础设施',
      description:
        '从内容营销平台到双语学校网站，了解不同团队如何部署、迁移并持续维护他们的应用。',
      listTitle: '全部客户故事',
      listDescription: '来自不同行业与场景的真实实践。',
      readStory: '阅读案例',
      empty: '暂无客户故事',
      ctaTitle: '也来分享你的故事',
      ctaDescription:
        '告诉我们你在运行哪些应用、遇到什么问题，我们看看 Websoft9 能帮上什么忙。',
      ctaPrimary: { label: '联系 Websoft9', url: '/contact-us' },
      ctaSecondary: { label: '查看客户与组织', url: '/customers' },
    },
    events: {
      kicker: '活动与交流',
      title: 'Websoft9 活动',
      description: '查看 Websoft9 近期活动安排，回顾往期活动。',
      browseSchedule: '查看活动日程',
      scheduleTitle: '近期活动',
      emptyTitle: '暂无已公布的活动安排',
      emptyDescription: '新的活动日程确认后将在此公布。',
      archiveTitle: '往期回顾',
      readRecap: '阅读活动报道',
      recap: {
        year: '2017',
        title: '阿里云云栖大会 · 深圳站',
        description: 'Websoft9 在云栖大会深圳站获得阿里云市场新锐奖。',
      },
    },
    about: {
      seoTitle: '关于我们：使命与发展历程',
      kicker: '关于 Websoft9',
      mission: '让业务在 AI 与人的协作中流畅运行',
      description:
        '我们为 AI 和人构建统一的应用与基础设施环境，让应用、资源与工作流程彼此连接，让每一项业务都能顺畅地开展。',
      storyLink: '我们的故事',
      belief: {
        kicker: '我们的理念',
        title: 'AI 和人，需要在\n同一个环境里工作',
        paragraphs: [
          '一项业务的背后，往往有许多应用、服务器、数据和工作流程。它们分散在不同的系统中，人们需要在这些系统之间切换、传递信息、协调工作。',
          '当 AI 也参与其中时，我们需要重新思考这些系统应该如何连接。',
          '我们相信，AI 和人应该能够在同一个环境中理解业务、使用资源、协同完成工作。',
        ],
        figureLabel: 'AI 和人共享统一环境，共同支撑业务运行的概念示意',
        people: '人',
        ai: 'AI',
        environment: '统一环境',
        environmentItems: ['应用', '工作流程', '基础设施'],
        outcome: '业务持续运行',
      },
      story: {
        kicker: '我们的故事',
        title: '一切，从帮助客户\n用好软件开始',
        paragraphs: [
          '创立 Websoft9 之前，我们的团队已经在企业管理软件行业工作了十多年。',
          '在与客户一起工作的过程中，我们发现，选好一款软件只是开始。准备运行环境、安装配置、维护更新，以及让它与其他系统协同工作，往往需要投入更多的时间和精力。',
          '2016 年，我们成立了微聚云，从开源软件的安装与交付开始，希望让更多人能够轻松地使用软件。随着服务的深入，我们越来越关注一个更长远的问题：',
        ],
        question: '如何让支撑业务的软件持续、稳定地运行下去？',
      },
      officeAlt: '微聚云办公室的入口与公司标志',
      journey: {
        kicker: '我们的发展历程',
        title: '从应用镜像到统一环境',
        items: [
          {
            period: '2016',
            title: '从软件安装开始',
            body: '我们从开源软件的安装与配置做起，帮助客户准备运行环境，解决软件使用过程中遇到的技术问题。',
          },
          {
            period: '2017–2020',
            title: '通过云平台交付软件',
            body: '我们将应用和运行环境打包成云镜像，通过云市场交付软件，让用户可以更快地在云上使用应用。',
          },
          {
            period: '2021 起',
            title: '构建云原生应用商店',
            body: '容器技术让应用的交付和管理有了新的可能。我们的工作也逐步从安装软件延伸到应用的部署、运行与维护。',
          },
          {
            period: '今天',
            title: '为 AI 和人构建统一环境',
            body: '我们将应用与基础设施联系起来，持续探索如何让 AI 和人共同参与应用管理、资源使用与业务工作流程。',
          },
        ],
        link: '了解 Websoft9 产品',
      },
      recognition: {
        kicker: '行业认可',
        title: '来自云平台的认可',
        allLink: '查看全部荣誉',
        openImage: '打开荣誉图片：{title}',
      },
      culture: {
        kicker: '我们的文化',
        title: '我们也在实践\n自己相信的工作方式',
        intro: '我们希望 AI 和人能够更好地协作，这也影响着我们自己每天的工作。',
        principles: [
          {
            title: '让知识可以被共享',
            body: '我们把解决问题的经验整理成文档，让下一位遇到相同问题的人可以接着往前走。',
          },
          {
            title: '让重复工作可以被自动化',
            body: '当一项工作需要反复执行时，我们会思考，能否将它变成一个工具、一段程序或一个自动化流程。',
          },
          {
            title: '探索与 AI 一起工作',
            body: '我们希望 AI 能够融入日常工作，与团队共同解决问题，探索更好的协作方式。',
          },
        ],
        link: '了解团队与职位',
      },
      contact: {
        title: '一起探索更好的业务运行方式',
        body: '无论你正在寻找合适的应用运行环境，还是希望与 Websoft9 开展合作，我们都愿意听听你的想法。',
      },
    },
    home: {
      hero: {
        eyebrow: 'WEBSOFT9 / 统一控制面板',
        title: '一个控制面板，管理应用与基础设施',
        description:
          '从应用目录选择模板，连接服务器与云账号，在同一个面板中检查部署状态并执行日常运维。',
        primary: { label: '浏览应用', url: '/apps' },
        secondary: { label: '查看专业服务', url: '/services' },
      },
      capabilitiesTitle: '部署、连接、管理、自动化',
      capabilitiesDescription: '把日常操作放在同一个可检查的流程里。',
      capabilities: [
        {
          title: '部署',
          description: '从应用目录选择应用，在确认前检查目标服务器和配置。',
        },
        {
          title: '连接',
          description: '在一个工作区中连接服务器、云账号和外部服务。',
        },
        {
          title: '管理',
          description: '在同一个面板中查看应用状态、资源使用和备份情况。',
        },
        {
          title: '自动化',
          description: '通过控制台、API、MCP 或 AI 助手执行可重复的操作。',
        },
      ],
      featuredTitle: '浏览应用',
      featuredDescription: '选择模板，比较环境要求，并在部署前检查目标服务器。',
      servicesTitle: '专业服务',
      servicesDescription: '获取部署、迁移和持续运维方面的支持。',
      resourcesTitle: '资源',
      resourcesDescription: '来自 Websoft9 的指南、客户案例和更新。',
      cta: {
        title: '选择模板，开始部署',
        description: '部署前先比较应用并检查目标服务器。',
        primary: { label: '浏览应用', url: '/apps' },
      },
    },
    pages: {
      apps: {
        kicker: '应用中心',
        title: '应用目录',
        description: '查找业务运营、协作、数据和开发所需的开源应用。',
      },
      resources: {
        kicker: '资源中心',
        title: '资源中心',
        description: '阅读解决方案、客户案例、博客和白皮书，了解产品与服务的应用范围。',
      },
      services: {
        kicker: '专业服务',
        title: '专业服务',
        description: 'Websoft9 通过专业服务满足企业的定制需求。',
        actionLabel: '提交服务需求',
        actionUrl: '/demand',
      },
      pricing: {
        kicker: '订阅方案',
        title: '价格',
        description: '按需订阅，在控制成本的同时获得企业级支持服务。',
      },
      features: {
        kicker: '产品能力',
        title: '功能',
        description: '从发现、试用、订阅到管理，在一个平台中管理应用生命周期。',
      },
      partner: {
        kicker: '伙伴计划',
        title: '伙伴计划',
        description: '连接应用提供商与云用户，为伙伴提供便捷的协作方式。',
        actionLabel: '成为伙伴',
        actionUrl: '/become-partner',
      },
      becomePartner: {
        kicker: '伙伴申请',
        title: '成为伙伴',
        description: '基于云原生应用市场，伙伴可以专注于咨询、集成和项目交付服务。',
        actionLabel: '填写伙伴申请',
      },
      partnerList: {
        kicker: '伙伴名录',
        title: '伙伴名录',
        description: '与伙伴一起服务更多客户场景。',
      },
      about: {
        kicker: '关于 Websoft9',
        title: '关于我们',
        description: '简化云原生使用，为顾客和伙伴创造更多价值。',
      },
      careers: {
        kicker: '加入我们',
        title: '招聘',
        description: '一群专注同一目标的人，因为热爱而不同。',
      },
      contact: {
        kicker: '联系我们',
        title: '联系我们',
        description: '客户成功团队期待你的联系，提供快速高效的服务。',
        actionLabel: '提交工单',
      },
      download: {
        kicker: '资料下载',
        title: '资料下载',
        description: '获取宣传册、白皮书和报告等资料。',
      },
      demo: {
        kicker: '试用 Websoft9',
        title: '试用 Websoft9',
        description: '部署 Websoft9，探索应用目录。',
        actionLabel: '申请测试机',
        actionUrl: '/trialrequest',
      },
      ticket: {
        kicker: '技术支持',
        title: '7×24 工单',
        description: '为企业客户提供稳定的技术支持服务。',
        actionLabel: '提交工单',
      },
      invoice: {
        kicker: '发票服务',
        title: '开具发票',
        description: '我们将在 3 个工作日内完成你的发票申请。',
        actionLabel: '填写发票申请',
      },
      demand: {
        kicker: '服务需求',
        title: '服务需求',
        description: '提交你的服务需求，客户成功团队会联系你确认范围。',
        actionLabel: '填写需求单',
      },
      trialRequest: {
        kicker: '测试申请',
        title: '申请专用测试机',
        description: '我们提供一台专用测试机供你独占使用 1 小时。',
        actionLabel: '填写测试申请',
      },
    },
    pricingPlans: [
      {
        key: 'free',
        name: '免费版',
        monthly: '¥0',
        yearly: '¥0',
        actionLabel: '免费使用',
        featureKeys: pricingPlanFeatureKeys.free,
      },
      {
        key: 'starter',
        name: '入门版',
        monthly: '¥20',
        yearly: '¥240',
        actionLabel: '立即试用',
        featureKeys: pricingPlanFeatureKeys.starter,
      },
      {
        key: 'standard',
        name: '标准版',
        monthly: '¥99',
        yearly: '¥999',
        actionLabel: '立即使用',
        featureKeys: pricingPlanFeatureKeys.standard,
      },
    ],
    sectionLabels: {
      profile: '公司简介',
      values: '使命与价值观',
      milestones: '发展历程',
      stats: '数据',
      culture: '工作文化',
      jobs: '招聘岗位',
      contactChannels: '联系方式',
      offices: '办公地址',
      partnerTypes: '伙伴类型',
      pricingIncludes: '包含内容',
      pricingFaq: '常见价格问题',
      capabilities: '核心功能',
      planHint: '按月或按年订阅，可随时取消。',
    },
    formLinks: {
      ticket: 'https://weda.websoft9.com/ticket/',
      invoice: 'https://weda.websoft9.com/invoice/',
      partner: 'https://weda.websoft9.com/becomeparter/',
      demand: 'https://weda.websoft9.com/demand/',
      trial: 'https://weda.websoft9.com/trialrequest/',
    },
  },
  'en-US': {
    description: 'Websoft9 is a unified control panel for applications and infrastructure.',
    fallbackHeroTitle: 'One control panel for applications and infrastructure',
    announcement: {
      enabled: true,
      label: 'API / MCP / AI assistant',
      message:
        'Run repeatable deployment and operations tasks from the console, API, MCP or an AI assistant.',
      linkLabel: 'Explore features',
      linkUrl: '/features',
    },
    customers: {
      kicker: 'Customer stories',
      title: 'Running applications and infrastructure, together with our customers',
      description:
        'From start-ups to the Global 500, Websoft9 helps teams of every size deploy, connect and keep managing their applications and servers.',
      action: { label: 'Explore customer stories', url: '#stories' },
      secondary: { label: 'Contact Websoft9', url: '/contact-us' },
      heroPanelLabel: 'Selected customers and organizations',
      statsTitle: 'Trusted through service',
      logosTitle: 'Chosen by teams across industries',
      logosDescription:
        'Our customers work across manufacturing, technology, education, finance, healthcare and public services.',
      storiesTitle: 'Customer stories',
      storiesDescription:
        'See how teams use Websoft9 to solve deployment, migration and day-to-day operations challenges.',
      featuredBadge: 'Featured story',
      readStory: 'Read story',
      directoryTitle: 'Customers and organizations',
      directoryDescription: 'A selection of customers and organizations using Websoft9 products and services.',
      website: 'Visit website',
      ctaTitle: 'Share your story too',
      ctaDescription:
        'Tell us what applications you run and where the work gets stuck. We will take a look at how Websoft9 can help.',
      ctaPrimary: { label: 'Request a service', url: '/demand' },
      ctaSecondary: { label: 'Browse applications', url: '/apps' },
    },
    awards: {
      kicker: 'Awards & recognition',
      title: 'Recognition from cloud platforms and industry',
      description:
        'Websoft9 works with major cloud platforms and has received recognition from cloud providers and customers.',
      action: { label: 'View all awards', url: '#awards' },
      secondary: { label: 'Explore the partner program', url: '/partner' },
      featuredLabel: 'Featured recognition',
      awardsTitle: 'Awards and honors',
      awardsDescription: 'Recognition from cloud platforms and industry programs reflects our continued work on cloud-native application delivery.',
      awardBadge: 'Award',
      qualificationsTitle: 'Qualifications',
      qualificationsDescription: 'Software copyright and patent certificates.',
      qualificationBadge: 'Qualification',
      ctaTitle: 'Serve more customers with Websoft9',
      ctaDescription: 'Explore the partner program, or tell us about your applications and infrastructure.',
      ctaPrimary: { label: 'Become a partner', url: '/partner' },
      ctaSecondary: { label: 'Contact us', url: '/contact-us' },
    },
    certificates: {
      kicker: 'Certificates',
      title: 'Software copyright and patent certificates',
      description: 'Websoft9 continues to invest in product development and holds software copyright and patent certificates.',
      action: { label: 'View certificates', url: '#certificates' },
      secondary: { label: 'About Websoft9', url: '/about-us' },
      featuredLabel: 'Company qualification',
      listTitle: 'Certificates and qualifications',
      listDescription: 'Select a certificate image to view the original.',
      openImage: 'View larger image',
      featuresLink: 'Explore product features',
      ctaTitle: 'Need qualification or compliance information?',
      ctaDescription: 'Contact us for more information about our products, services and company qualifications.',
      ctaPrimary: { label: 'Contact us', url: '/contact-us' },
      ctaSecondary: { label: 'View awards', url: '/awards' },
    },
    successStories: {
      kicker: 'Success stories',
      title: 'See how customers run applications and infrastructure with Websoft9',
      description:
        'From content marketing platforms to bilingual school websites, learn how teams deploy, migrate and maintain their applications.',
      listTitle: 'All success stories',
      listDescription: 'Real practices from different industries and scenarios.',
      readStory: 'Read story',
      empty: 'No customer stories yet.',
      ctaTitle: 'Share your story too',
      ctaDescription:
        'Tell us what applications you run and where the work gets stuck. We will take a look at how Websoft9 can help.',
      ctaPrimary: { label: 'Contact Websoft9', url: '/contact-us' },
      ctaSecondary: { label: 'View customers and organizations', url: '/customers' },
    },
    events: {
      kicker: 'Events and community',
      title: 'Websoft9 events',
      description: 'Find upcoming Websoft9 events and catch up on past ones.',
      browseSchedule: 'View the schedule',
      scheduleTitle: 'Upcoming events',
      emptyTitle: 'No upcoming events listed',
      emptyDescription: 'New event details will appear here when confirmed.',
      archiveTitle: 'Past events',
      readRecap: 'Read the recap (in Chinese)',
      recap: {
        year: '2017',
        title: 'Alibaba Cloud Yunqi Conference, Shenzhen',
        description: 'Websoft9 received an award from Alibaba Cloud Marketplace at the Shenzhen stop of the conference.',
      },
    },
    about: {
      seoTitle: 'Our mission and story',
      kicker: 'About Websoft9',
      mission: 'Helping people and AI work together to keep business running smoothly',
      description:
        'We bring applications and infrastructure together in one environment, connecting the apps, resources, and workflows that people and AI rely on to run a business.',
      storyLink: 'Our story',
      belief: {
        kicker: 'What we believe',
        title: 'People and AI need a\nshared environment',
        paragraphs: [
          'Behind every business are applications, servers, data, and workflows. When they are scattered across different systems, people spend time switching tools, sharing information, and coordinating work.',
          'As AI becomes part of that work, we need to rethink how these systems connect.',
          'We believe people and AI should be able to understand the work, access resources, and collaborate in one shared environment.',
        ],
        figureLabel: 'A conceptual view of people and AI sharing one environment to keep business running',
        people: 'People',
        ai: 'AI',
        environment: 'Unified environment',
        environmentItems: ['Applications', 'Workflows', 'Infrastructure'],
        outcome: 'Business keeps running',
      },
      story: {
        kicker: 'Our story',
        title: 'It started with helping\npeople use software',
        paragraphs: [
          'Before founding Websoft9, our team spent more than a decade working with enterprise software.',
          'Working alongside customers, we learned that choosing the right software was only the beginning. Preparing infrastructure, installing applications, maintaining them, and connecting them to other systems often took even more effort.',
          'In 2016, we founded Websoft9 and began by making open-source software easier to install and use. Over time, a bigger question emerged:',
        ],
        question: 'How can we keep the software that businesses depend on running reliably?',
      },
      officeAlt: 'The entrance to the Websoft9 office with the company sign',
      journey: {
        kicker: 'Our journey',
        title: 'From cloud images to\na unified environment',
        items: [
          {
            period: '2016',
            title: 'Making software easier to install',
            body: 'We began by installing and configuring open-source software, helping customers prepare their environments and solve the technical problems they encountered along the way.',
          },
          {
            period: '2017–2020',
            title: 'Bringing software to the cloud',
            body: 'We packaged applications with their runtime environments as cloud images and delivered them through cloud marketplaces, so users could start using applications sooner.',
          },
          {
            period: 'Since 2021',
            title: 'Building a cloud-native app catalog',
            body: 'Containers opened new possibilities for delivering and managing applications. Our work grew from installation to deployment, operation, and maintenance.',
          },
          {
            period: 'Today',
            title: 'Building a shared environment for people and AI',
            body: 'We connect applications with infrastructure and continue exploring how people and AI can work together across application management, resource use, and business workflows.',
          },
        ],
        link: 'Explore Websoft9 products',
      },
      recognition: {
        kicker: 'Recognition',
        title: 'Recognized by cloud providers',
        allLink: 'View all recognition',
        openImage: 'Open award image: {title}',
      },
      culture: {
        kicker: 'Our culture',
        title: 'We put our beliefs\ninto practice',
        intro: 'The way we think about collaboration between people and AI shapes how we work as a team.',
        principles: [
          {
            title: 'Share what we learn',
            body: 'We turn experience into documentation so others can build on what we have learned.',
          },
          {
            title: 'Automate repetitive work',
            body: 'When a task keeps coming back, we look for ways to turn it into a tool, a script, or an automated workflow.',
          },
          {
            title: 'Explore working with AI',
            body: 'We want AI to become part of everyday work and help us discover better ways to collaborate.',
          },
        ],
        link: 'Explore our team and careers',
      },
      contact: {
        title: "Let's explore better ways to run your business",
        body: "Whether you're looking for a better environment for your applications or exploring a partnership with Websoft9, we'd love to hear from you.",
      },
    },
    home: {
      hero: {
        eyebrow: 'WEBSOFT9 / UNIFIED CONTROL PANEL',
        title: 'One control panel for applications and infrastructure',
        description:
          'Choose a template from the catalog, connect servers and cloud accounts, then check deployment state and run routine operations from one panel.',
        primary: { label: 'Explore applications', url: '/apps' },
        secondary: { label: 'View services', url: '/services' },
      },
      capabilitiesTitle: 'Deploy, connect, manage and automate',
      capabilitiesDescription: 'Keep routine operations in one reviewable flow.',
      capabilities: [
        {
          title: 'Deploy',
          description: 'Choose an application from the catalog and review the target server before confirming.',
        },
        {
          title: 'Connect',
          description: 'Link servers, cloud accounts and external services in one workspace.',
        },
        {
          title: 'Manage',
          description: 'Check application state, resource usage and backups from the same panel.',
        },
        {
          title: 'Automate',
          description: 'Run repeatable steps through the console, API, MCP or an AI assistant.',
        },
      ],
      featuredTitle: 'Explore applications',
      featuredDescription:
        'Choose a template, compare requirements and review the target server before deployment.',
      servicesTitle: 'Services',
      servicesDescription: 'Get help with deployment, migration and ongoing operations.',
      resourcesTitle: 'Resources',
      resourcesDescription: 'Guides, customer stories and updates from Websoft9.',
      cta: {
        title: 'Choose a template and start a deployment',
        description: 'Compare applications and review the target server before you deploy.',
        primary: { label: 'Browse applications', url: '/apps' },
      },
    },
    pages: {
      apps: {
        kicker: 'Application catalog',
        title: 'Applications',
        description: 'Find tools for business operations, collaboration, data and development.',
      },
      resources: {
        kicker: 'Resource center',
        title: 'Resources',
        description:
          'Read solutions, customer stories, blogs and white papers to understand how Websoft9 products and services apply.',
      },
      services: {
        kicker: 'Professional services',
        title: 'Services',
        description: 'Websoft9 meets customized business needs with professional services.',
        actionLabel: 'Request a service',
        actionUrl: '/demand',
      },
      pricing: {
        kicker: 'Subscription plans',
        title: 'Pricing',
        description:
          'On-demand subscriptions help you control costs while giving you access to enterprise-grade support.',
      },
      features: {
        kicker: 'Product capabilities',
        title: 'Features',
        description:
          'Find it, try it, subscribe to it and manage it from one platform for the application lifecycle.',
      },
      partner: {
        kicker: 'Partner program',
        title: 'Partner',
        description:
          'We connect application providers and cloud users, giving partners a practical way to work together.',
        actionLabel: 'Become a partner',
        actionUrl: '/become-partner',
      },
      becomePartner: {
        kicker: 'Partner application',
        title: 'Become a partner',
        description:
          'Build on the cloud-native application marketplace so partners can focus on consulting, integration and project delivery.',
        actionLabel: 'Apply to become a partner',
      },
      partnerList: {
        kicker: 'Partner directory',
        title: 'Partner list',
        description: 'Together with our partners, we serve more customer scenarios.',
      },
      about: {
        kicker: 'About Websoft9',
        title: 'About us',
        description: 'Simplify cloud-native use and create more value for customers and partners.',
      },
      careers: {
        kicker: 'Join us',
        title: 'Careers',
        description: 'A group of people focused on one goal, made different by what they love.',
      },
      contact: {
        kicker: 'Contact',
        title: 'Contact us',
        description:
          'Our Customer Success Team is ready to help with quick and efficient service.',
        actionLabel: 'Submit a ticket',
      },
      download: {
        kicker: 'Downloads',
        title: 'Download',
        description: 'Get brochures, white papers, reports and other resources.',
      },
      demo: {
        kicker: 'Try Websoft9',
        title: 'Try Websoft9',
        description: 'Deploy Websoft9 and explore the application catalog.',
        actionLabel: 'Request a test machine',
        actionUrl: '/trialrequest',
      },
      ticket: {
        kicker: 'Technical support',
        title: '7×24 ticket',
        description:
          'We provide reliable technical support to our corporate customers to keep operations stable.',
        actionLabel: 'Submit a ticket',
      },
      invoice: {
        kicker: 'Invoicing',
        title: 'Invoice request',
        description: 'We complete invoice requests within 3 working days.',
        actionLabel: 'Request an invoice',
      },
      demand: {
        kicker: 'Service request',
        title: 'Service demand',
        description:
          'Submit your service requirement and the Customer Success Team will confirm the scope with you.',
        actionLabel: 'Fill in the request form',
      },
      trialRequest: {
        kicker: 'Trial request',
        title: 'Request a dedicated test machine',
        description: 'We provision a dedicated test machine for your exclusive use for 1 hour.',
        actionLabel: 'Request a trial',
      },
    },
    pricingPlans: [
      {
        key: 'free',
        name: 'Free',
        monthly: '$0',
        yearly: '$0',
        actionLabel: 'Use for free',
        featureKeys: pricingPlanFeatureKeys.free,
      },
      {
        key: 'starter',
        name: 'Starter',
        monthly: '$3',
        yearly: '$35',
        actionLabel: 'Try it',
        featureKeys: pricingPlanFeatureKeys.starter,
      },
      {
        key: 'standard',
        name: 'Standard',
        monthly: '$15',
        yearly: '$175',
        actionLabel: 'Try it',
        featureKeys: pricingPlanFeatureKeys.standard,
      },
    ],
    sectionLabels: {
      profile: 'Company profile',
      values: 'Mission and values',
      milestones: 'Milestones',
      stats: 'By the numbers',
      culture: 'How we work',
      jobs: 'Open roles',
      contactChannels: 'Contact channels',
      offices: 'Offices',
      partnerTypes: 'Partner types',
      pricingIncludes: 'What is included',
      pricingFaq: 'Pricing FAQ',
      capabilities: 'Product capabilities',
      planHint: 'Subscribe monthly or yearly and cancel at any time.',
    },
    formLinks: {
      ticket: 'https://weda.websoft9.com/ticket_en/',
      invoice: 'https://weda.websoft9.com/invoice/',
      partner: 'https://weda.websoft9.com/becomeparter_en/',
      demand: 'https://weda.websoft9.com/demand_en/',
      trial: 'https://weda.websoft9.com/trialrequest_en/',
    },
  },
}
