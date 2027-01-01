import type { Locale } from '@/data/routes'
import type { SuccessCopy } from '../_components/SuccessView'

// Design-preview copy. Service model statements, roles, guardrails and the
// English copy are working drafts pending business confirmation.
export const draft: Record<Locale, SuccessCopy> = {
  'zh-CN': {
    seoTitle: '客户成功',
    seoDescription:
      'Websoft9 将 AI 数字员工的专业能力与客户成功团队的判断和陪伴结合，让团队专注于业务成长。',
    preview: '设计预览',
    placeholderLabel: '占位内容',
    previewNotice:
      '设计预览：团队照片、团队姓名、团队规模、客户证言与响应时效均为占位内容，发布前需替换为已确认的信息。',
    hero: {
      kicker: '客户成功',
      title: '我们用 AI 工作，用心与你协作。',
      description:
        '在 Websoft9，AI 数字员工承担日常的技术工作，客户成功团队负责理解你的需求、管理 AI、处理复杂问题，陪伴你的业务成长。',
      primaryLabel: '联系客户成功团队',
      secondaryLabel: '查看服务',
      panelLabel: '服务模式',
      panelMeta: 'HUMAN IN THE LOOP',
      panelAlt: 'Websoft9 服务模式示意图：AI 数字员工负责执行，客户成功团队理解目标、管理 AI 并负责例外处理，两者围绕客户的业务目标协作。',
      centerTitle: '你的业务目标',
      centerBody: '专注业务',
      aiTitle: 'AI 数字员工',
      aiBody: '执行 · 分析 · 监测',
      teamTitle: '客户成功团队',
      teamBody: '理解 · 管理 · 负责',
      loopLabel: '持续协作',
    },
    why: {
      kicker: '为什么需要人',
      title: 'AI 把重复工作接过去，人把注意力放回你身上。',
      description:
        '我们相信，技术越智能，理解客户、判断问题和建立信任就越重要。',
      items: [
        {
          number: '01',
          title: 'AI 负责日常执行',
          body: 'AI 数字员工承担重复、持续的技术工作，让团队把时间留给需要判断的地方。',
        },
        {
          number: '02',
          title: '人理解业务上下文',
          body: '客户成功团队了解你的目标、约束和优先级，把业务需求翻译成可执行的方案。',
        },
        {
          number: '03',
          title: '人管理 AI，也负责例外',
          body: '团队配置和复核 AI 的工作，在复杂或高风险的问题上接手，并对结果负责。',
        },
      ],
    },
    workflow: {
      kicker: '协作方式',
      title: '人机协作，不是把工作交出去就不管。',
      description:
        '从第一次沟通到持续改进，AI 和客户成功团队始终围绕同一个目标分工。选择阶段查看双方各自负责什么。',
      aiLabel: 'AI 数字员工',
      teamLabel: '客户成功团队',
      stagesLabel: '协作阶段',
      stages: [
        {
          key: 'understand',
          name: '理解目标',
          summary: '先听你说，再确定要解决什么问题。',
          ai: ['整理已有信息，为讨论做准备'],
          team: ['了解业务目标、现有环境与边界', '确认优先级和需要人工把关的环节'],
        },
        {
          key: 'configure',
          name: '配置分工',
          summary: '把目标变成清晰的职责与权限。',
          ai: ['在确认的范围内执行日常任务'],
          team: ['确定服务范围、权限与升级路径', '配置 AI 的工作方式并约定复核点'],
        },
        {
          key: 'operate',
          name: '运行复核',
          summary: 'AI 日常运行，团队看着关键结果。',
          ai: ['持续执行任务，汇总状态与异常'],
          team: ['复核关键结果，处理复杂问题', '在你需要时接手并同步进展'],
        },
        {
          key: 'improve',
          name: '复盘改进',
          summary: '一起回顾，让协作越来越顺。',
          ai: ['整理运行记录，减少重复工作'],
          team: ['回顾目标、问题与变化', '调整分工与后续计划'],
        },
      ],
      stageNote: '以上为设计预览中的协作模型，具体服务范围与响应方式以双方确认的合作约定为准。',
    },
    roles: {
      kicker: '服务你的人',
      title: '一支懂业务、也懂技术的团队。',
      description:
        '不同阶段由不同角色参与。具体配置会在合作开始时根据你的需求确认。',
      sizeLabel: '团队规模',
      sizeValue: '待补充',
      peopleLabel: '团队成员预览（占位）',
      people: [
        {
          key: 'member-1',
          role: '客户成功经理',
          name: '姓名 · 待补充',
          photoLabel: '照片占位',
        },
        {
          key: 'member-2',
          role: '方案与交付顾问',
          name: '姓名 · 待补充',
          photoLabel: '照片占位',
        },
        {
          key: 'member-3',
          role: '支持与 AI 运营',
          name: '姓名 · 待补充',
          photoLabel: '照片占位',
        },
      ],
      photosCaption: '示意图 · 当前为占位照片，后续替换为 Websoft9 团队真实照片',
      photosCredit: '占位图片来源：Startup Stock Photos / Openverse，CC0 1.0',
      photos: [
        { key: 'collaboration', alt: '示意图：几个人围坐在桌旁讨论并记录工作' },
        { key: 'meeting', alt: '示意图：团队围坐在桌旁使用电脑交流' },
        { key: 'notes', alt: '示意图：团队成员在桌旁做笔记' },
      ],
      items: [
        {
          key: 'csm',
          title: '客户成功经理',
          body: '倾听目标，协调资源，持续跟进结果，是你在 Websoft9 的主要联系人。',
        },
        {
          key: 'consultant',
          title: '方案与交付顾问',
          body: '把业务需求梳理成可执行的部署、集成与配置方案。',
        },
        {
          key: 'operations',
          title: '支持与 AI 运营',
          body: '处理日常问题，管理 AI 的规则与权限，复核并改进运行效果。',
        },
      ],
    },
    testimonials: {
      kicker: '客户评价',
      title: '客户证言（占位）',
      description:
        '正式发布前，这里将替换为经过客户授权的评价、姓名与公司信息。',
      items: [
        {
          key: 'quote-1',
          quote:
            '客户证言占位：这里将展示客户如何与 Websoft9 客户成功团队协作，以及对服务方式的评价。',
          name: '客户姓名 · 待补充',
          role: '职位 · 待补充',
          company: '公司 · 待补充',
        },
        {
          key: 'quote-2',
          quote:
            '客户证言占位：这里将展示客户对 AI 与人工协作效果的真实反馈。',
          name: '客户姓名 · 待补充',
          role: '职位 · 待补充',
          company: '公司 · 待补充',
        },
      ],
    },
    guardrails: {
      kicker: '责任边界',
      title: 'AI 做事，人负责。',
      description:
        '当 AI 参与关键的技术工作时，清晰的边界比承诺更重要。',
      commitmentsLabel: '响应与协作时效（占位）',
      commitments: [
        { label: '首次响应', value: '待确认' },
        { label: '问题升级', value: '待确认' },
        { label: '复盘频率', value: '待确认' },
      ],
      items: [
        {
          title: '在授权范围内执行',
          body: 'AI 数字员工按照双方确认的范围和权限开展工作。',
        },
        {
          title: '关键步骤由人确认',
          body: '涉及重要变更或敏感操作的环节，由团队复核后再推进。',
        },
        {
          title: '复杂问题转人工',
          body: '超出预设范围或需要业务判断的问题，由客户成功团队接手。',
        },
        {
          title: '你保留最终决定权',
          body: '是否调整方向、范围或权限，始终由你和团队共同确认。',
        },
      ],
    },
    faq: {
      kicker: '常见问题',
      title: '你可能还想了解',
      proofTitle: '看看团队如何与客户一起工作',
      proofLinks: [
        { label: '客户与组织', href: '/customers' },
        { label: '客户故事', href: '/case' },
      ],
      items: [
        {
          question: 'Websoft9 是 AI 产品，还是服务？',
          answer:
            '两者都是。产品由 AI 数字员工驱动，客户成功团队负责理解目标、管理 AI，并在需要时接手。',
        },
        {
          question: '客户成功团队和普通客服有什么区别？',
          answer:
            '客服主要响应具体问题；客户成功团队更关注你的长期目标，协调方案、交付和持续改进。',
        },
        {
          question: 'AI 做错了怎么办？',
          answer:
            'AI 在约定权限内执行，关键环节由团队复核；复杂或超出范围的情况会转由人处理。具体机制会在合作开始时确认。',
        },
        {
          question: '可以只使用产品，不需要团队吗？',
          answer:
            '可以联系我们讨论适合的协作方式。我们会在开始前说明服务范围、边界和双方分工。',
          linkLabel: '联系我们',
        },
      ],
    },
    cta: {
      kicker: '从一次沟通开始',
      title: '聊聊你正在管理的应用和团队。',
      description:
        '客户成功团队愿意先听听你的目标与现状，再一起确定下一步。',
      primaryLabel: '联系客户成功团队',
      secondaryLabel: '查看服务',
    },
  },
  'en-US': {
    seoTitle: 'Customer Success',
    seoDescription:
      'Websoft9 pairs AI digital employees with a human customer success team that understands your goals, manages the AI and stays with you as you grow.',
    preview: 'Design preview',
    placeholderLabel: 'Placeholder',
    previewNotice:
      'Design preview: team photos, names, team size, customer quotes and response times are placeholders to be replaced with approved information before publishing.',
    hero: {
      kicker: 'Customer success',
      title: 'We work with AI. We work with you.',
      description:
        'At Websoft9, AI digital employees handle day-to-day technical work. Our customer success team understands your needs, manages the AI and takes on complex problems, staying with you as your business grows.',
      primaryLabel: 'Contact customer success',
      secondaryLabel: 'Explore services',
      panelLabel: 'Service model',
      panelMeta: 'HUMAN IN THE LOOP',
      panelAlt:
        'Websoft9 service model illustration: AI digital employees execute, while the customer success team understands goals, manages the AI and handles exceptions around the customer’s business goals.',
      centerTitle: 'Your business goals',
      centerBody: 'Focus on your work',
      aiTitle: 'AI digital employees',
      aiBody: 'Execute · analyse · monitor',
      teamTitle: 'Customer success team',
      teamBody: 'Understand · manage · own',
      loopLabel: 'Continuous collaboration',
    },
    why: {
      kicker: 'Why people',
      title: 'AI takes the repetitive work. People bring the focus back to you.',
      description:
        'The smarter the technology, the more it matters to understand customers, judge situations and build trust.',
      items: [
        {
          number: '01',
          title: 'AI handles day-to-day execution',
          body: 'AI digital employees take on repetitive, ongoing technical work so the team can spend its time where judgement is needed.',
        },
        {
          number: '02',
          title: 'People understand the context',
          body: 'The customer success team learns your goals, constraints and priorities, turning business needs into a workable plan.',
        },
        {
          number: '03',
          title: 'People manage AI and exceptions',
          body: 'The team configures and reviews the AI’s work, steps in on complex or high-risk issues, and stays accountable for the outcome.',
        },
      ],
    },
    workflow: {
      kicker: 'How we work together',
      title: 'Collaboration does not end when the work is handed over.',
      description:
        'From the first conversation to ongoing improvement, AI and the customer success team work around the same goal. Choose a stage to see who does what.',
      aiLabel: 'AI digital employees',
      teamLabel: 'Customer success team',
      stagesLabel: 'Collaboration stages',
      stages: [
        {
          key: 'understand',
          name: 'Understand goals',
          summary: 'Listen first, then agree on the problem to solve.',
          ai: ['Organise existing information to prepare for the conversation'],
          team: ['Learn your goals, current environment and constraints', 'Confirm priorities and where people should review the work'],
        },
        {
          key: 'configure',
          name: 'Configure the split',
          summary: 'Turn goals into clear responsibilities and permissions.',
          ai: ['Carry out routine tasks within the agreed scope'],
          team: ['Define scope, permissions and escalation paths', 'Set up how the AI works and where the team reviews it'],
        },
        {
          key: 'operate',
          name: 'Run and review',
          summary: 'AI works day to day; the team watches the key outcomes.',
          ai: ['Run tasks continuously and summarise status and exceptions'],
          team: ['Review key results and handle complex issues', 'Step in when you need help and keep you updated'],
        },
        {
          key: 'improve',
          name: 'Review and improve',
          summary: 'Look back together and make the collaboration smoother.',
          ai: ['Organise operating records and reduce repetitive work'],
          team: ['Review goals, issues and changes', 'Adjust the split of work and what comes next'],
        },
      ],
      stageNote:
        'This is a working model for design review. Final service scope and response commitments will be confirmed in your agreement.',
    },
    roles: {
      kicker: 'Your team',
      title: 'People who understand the business and the technology.',
      description:
        'Different roles join at different stages. We confirm the right mix when we start working together.',
      sizeLabel: 'Team size',
      sizeValue: 'TBD',
      peopleLabel: 'Team member previews (placeholders)',
      people: [
        {
          key: 'member-1',
          role: 'Customer success manager',
          name: 'Name · TBD',
          photoLabel: 'Photo placeholder',
        },
        {
          key: 'member-2',
          role: 'Solution and delivery consultant',
          name: 'Name · TBD',
          photoLabel: 'Photo placeholder',
        },
        {
          key: 'member-3',
          role: 'Support and AI operations',
          name: 'Name · TBD',
          photoLabel: 'Photo placeholder',
        },
      ],
      photosCaption:
        'Illustrative placeholder — to be replaced with real Websoft9 team photos',
      photosCredit: 'Placeholder image source: Startup Stock Photos / Openverse, CC0 1.0',
      photos: [
        {
          key: 'collaboration',
          alt: 'Illustration placeholder: people sitting around a table discussing and taking notes',
        },
        {
          key: 'meeting',
          alt: 'Illustration placeholder: a team meeting around a table with a laptop',
        },
        {
          key: 'notes',
          alt: 'Illustration placeholder: team members taking notes at a table',
        },
      ],
      items: [
        {
          key: 'csm',
          title: 'Customer success manager',
          body: 'Listens to your goals, coordinates resources and follows through on outcomes as your main contact at Websoft9.',
        },
        {
          key: 'consultant',
          title: 'Solution and delivery consultant',
          body: 'Turns business needs into a practical deployment, integration and configuration plan.',
        },
        {
          key: 'operations',
          title: 'Support and AI operations',
          body: 'Handles day-to-day questions, manages AI rules and permissions, and reviews and improves how it runs.',
        },
      ],
    },
    testimonials: {
      kicker: 'Customer voices',
      title: 'Customer quotes (placeholders)',
      description:
        'Before publishing, these will be replaced with approved quotes, names and company details.',
      items: [
        {
          key: 'quote-1',
          quote:
            'Customer quote placeholder: this space will show how a customer works with the Websoft9 customer success team.',
          name: 'Customer name · TBD',
          role: 'Role · TBD',
          company: 'Company · TBD',
        },
        {
          key: 'quote-2',
          quote:
            'Customer quote placeholder: this space will show a customer’s feedback on working with AI and people together.',
          name: 'Customer name · TBD',
          role: 'Role · TBD',
          company: 'Company · TBD',
        },
      ],
    },
    guardrails: {
      kicker: 'Accountability',
      title: 'AI does the work. People stay accountable.',
      description:
        'When AI takes part in important technical work, clear boundaries matter more than promises.',
      commitmentsLabel: 'Response and collaboration commitments (placeholders)',
      commitments: [
        { label: 'First response', value: 'TBD' },
        { label: 'Escalation', value: 'TBD' },
        { label: 'Review cadence', value: 'TBD' },
      ],
      items: [
        {
          title: 'Work within agreed permissions',
          body: 'AI digital employees act within the scope and access confirmed with you.',
        },
        {
          title: 'People confirm key steps',
          body: 'Important changes or sensitive operations are reviewed by the team before moving ahead.',
        },
        {
          title: 'Complex issues go to people',
          body: 'When something falls outside the agreed scope or needs business judgement, the customer success team takes over.',
        },
        {
          title: 'You keep the final say',
          body: 'Changes to direction, scope or permissions are agreed with you and the team together.',
        },
      ],
    },
    faq: {
      kicker: 'FAQ',
      title: 'Questions you may have',
      proofTitle: 'See how teams work with Websoft9',
      proofLinks: [
        { label: 'Customers and organisations', href: '/customers' },
        { label: 'Customer stories', href: '/case' },
      ],
      items: [
        {
          question: 'Is Websoft9 an AI product or a service?',
          answer:
            'Both. The platform is driven by AI digital employees, while the customer success team understands your goals, manages the AI and steps in when needed.',
        },
        {
          question: 'How is customer success different from ordinary support?',
          answer:
            'Support responds to specific issues. Customer success focuses on your longer-term goals and coordinates plans, delivery and ongoing improvement.',
        },
        {
          question: 'What happens if the AI makes a mistake?',
          answer:
            'AI works within agreed permissions and the team reviews key steps. Complex or out-of-scope situations go to people. The exact process is confirmed when we start working together.',
        },
        {
          question: 'Can I use the product without the team?',
          answer:
            'Talk to us about the collaboration that fits. Before we start, we explain the service scope, boundaries and who does what.',
          linkLabel: 'Contact us',
        },
      ],
    },
    cta: {
      kicker: 'Start with a conversation',
      title: 'Tell us about the applications and team you manage.',
      description:
        'The customer success team is happy to listen to your goals and current setup, then agree on the next step together.',
      primaryLabel: 'Contact customer success',
      secondaryLabel: 'Explore services',
    },
  },
}
