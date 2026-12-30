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

export type SiteCopy = {
  description: string
  fallbackHeroTitle: string
  announcement: AnnouncementCopy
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
