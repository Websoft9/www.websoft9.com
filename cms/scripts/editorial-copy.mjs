// Seed copy for the December 2026 snapshot only. The public site reads from Payload.
// Short localized introductions are editorial adaptations; keep original articles for review.
export const productCopy = {
  django: [
    'Django · Python Web 开发框架',
    '用于构建安全、数据驱动网站的 Python 框架。',
    'Django 集成了数据模型、URL 路由、视图、模板和用户认证。',
    '开发者可以用 Python 定义数据结构，通过迁移管理数据库变更，并使用自动生成的管理后台维护内容。',
  ],
  springboot: [
    'Spring Boot · Java 应用框架',
    '用于构建独立运行的 Spring 应用的 Java 框架。',
    'Spring Boot 根据应用依赖自动配置常用 Spring 组件。',
    '项目可通过起步依赖引入 Web 服务、数据访问和监控能力。内嵌服务器支持将应用打包为可直接运行的程序。',
  ],
  nextjs: [
    'Next.js · React 全栈框架',
    '提供路由、渲染与服务端功能的 React 框架。',
    'Next.js 结合文件路由、服务端渲染和静态生成，支持在同一项目中开发前后端。',
    'App Router 根据目录组织页面和布局。开发者可以在服务端读取数据，用客户端组件实现交互，并通过路由处理程序提供接口。',
  ],
  hermes: [
    'Hermes Agent · 智能助手',
    '支持工具调用、记忆与消息渠道的智能助手。',
    'Hermes Agent 将任务工具、持久记忆和对话界面结合起来。',
    '可通过工具集完成网页检索、文件操作和终端任务，并在不同对话之间保留有用的上下文。',
  ],
  vespa: [
    'Vespa · 搜索与推荐平台',
    '支持检索、排序和在线推理的搜索平台。',
    'Vespa 将文档存储、向量搜索和相关性排序放在同一查询系统中。',
    '同一次查询可以结合全文匹配、结构化过滤与近邻搜索，按业务定义的排序表达式计算相关性。',
  ],
  timescaledb: [
    'TimescaleDB · 时序数据库',
    '用于管理时间序列数据的 PostgreSQL 扩展。',
    'TimescaleDB 在 PostgreSQL 中提供面向时间的存储和分析能力。',
    '超表按时间分区，同时保留常用的 SQL 接口。适用于设备指标、监控数据与事件记录的写入和聚合。',
  ],
  qdrant: [
    'Qdrant · 向量数据库',
    '面向相似度检索和语义搜索的向量数据库。',
    'Qdrant 将向量、唯一标识和结构化属性存为可搜索的数据点。',
    '在向量近邻查询中加入属性过滤，能够按类别、时间或其他条件缩小搜索范围，适合推荐和检索增强生成。',
  ],
  qwenpaw: [
    'QwenPaw · 个人 AI 工作台',
    '支持多智能体协作的个人 AI 工作台。',
    'QwenPaw 可以在用户自己的环境中运行可配置的个人智能体。',
    '通过工作空间组织智能体、工具和任务，让不同助手在各自的上下文中处理日常工作。',
  ],
  grav: [
    'Grav CMS · 文件型内容管理系统',
    '轻量、灵活的文件型内容管理系统。',
    'Grav 基于 PHP，以文件存储站点内容和配置。',
    '内容使用 Markdown 编写，主题和插件负责样式与扩展能力。站点无需独立的关系型数据库，便于备份与版本管理。',
  ],
  symfony: [
    'Symfony · PHP 开发框架',
    'PHP Web 框架与可复用的组件库。',
    'Symfony 提供模块化组件，支持在现有项目中按需引入或构建完整应用。',
    '路由、依赖注入、表单和数据验证等组件可以独立使用。框架把它们组合起来，帮助团队组织大型应用。',
  ],
  ffmpeg: ['FFmpeg · 音视频处理工具'],
  dsh: [
    null,
    null,
    'DeepSeek Harness 为 AI 智能体提供任务执行环境。',
    '它将智能体的执行循环与工具、上下文和外部能力分开，便于在不同任务中组合和复用。',
  ],
  pgvector: [
    null,
    null,
    'pgvector 为 PostgreSQL 增加向量类型、距离运算符和索引。',
    '嵌入向量可以和业务数据一起存储，通过 SQL 执行精确或近似近邻查询，并结合关系过滤条件。',
  ],
  opendesign: [
    null,
    null,
    'OpenDesign 将智能体与可复用的设计资源连接起来。',
    '在一个工作空间中组织设计素材、任务和生成结果，用连接的智能体创建与迭代数字作品。',
  ],
  geoserver: [
    null,
    null,
    null,
    'GeoServer 连接地理空间数据源，通过开放标准发布地图和要素。客户端可以访问同一份地理数据，按需请求地图、属性和空间信息。',
  ],
  jfrog: [
    null,
    null,
    null,
    'Artifactory 为开发依赖与构建产物提供共享仓库，支持集中管理软件包、代理上游仓库，并在持续交付流程中追踪和分发制品。',
  ],
  affine: [
    null,
    null,
    null,
    'AFFiNE 将文档、无限白板和结构化数据库整合到同一工作空间。团队可以在文字与视觉视图之间切换，共同整理知识和项目资料。',
  ],
}
export const serviceCopy = {
  'cloud-distribution-for-isv': [
    'Distribute commercial software through public cloud marketplaces.',
    'We install and package your application as a cloud image and help prepare its marketplace listing and delivery process.',
    'Plan for container or virtual machine delivery, upgrades and marketplace requirements. Container images are preferred.',
  ],
  'fault-rescue': [
    'Get help diagnosing an outage and restoring your application.',
    'An engineer investigates the failure, isolates affected components and works with your team to recover the service.',
    'Recovery focuses on availability. It does not include interface improvements or guarantee full recovery. Confirm backup availability first.',
  ],
  'cloud-migration': [
    'Plan your cloud migration around your workload and business requirements.',
    'We help assess dependencies and select tools for migrating servers, application data and databases, then plan the cutover and validation.',
    'Check capacity, runtime requirements, load balancing, cloud accounts, project contacts and data readiness.',
  ],
  'application-wordpress': [
    'Get WordPress support for your content marketing site.',
    'We help teams deploy, maintain and improve WordPress sites, from the underlying infrastructure to the plugins and publishing workflow.',
    'Confirm the site scope, languages and maintenance requirements. Support is available in English and Chinese.',
  ],
  'security-service': [
    'Protect cloud workloads and reduce risks to business data.',
    'We assess cloud configurations and application risks and help prioritize and implement remediation.',
    'Prepare certificates, secure production access, a recoverable backup and a security contact.',
  ],
  'automation-for-devops': [
    'Implement and run the tools for continuous delivery.',
    'We work with engineering teams to automate repeatable build, deployment and operations tasks.',
    'Supported tools include shell scripting, PowerShell, cloud APIs, Ansible, Dockerfiles and Docker Compose.',
  ],
  'automation-for-business': [
    'Design and implement business workflows with automation tools and AI.',
    'Identify repetitive tasks, connect existing systems and build workflows that employees can monitor and refine.',
    'Start with a process review, build a small workflow and evaluate the results before expanding.',
  ],
  'websoft9-premium-support': [
    'Get priority help beyond standard after-sales support.',
    'Select a support plan that fits the complexity of your systems and the assistance your team needs.',
    'Plans can be purchased monthly or annually. Confirm benefits for your selected tier.',
  ],
  'application-highe-performance': [
    'Improve cloud application performance.',
    'We analyze bottlenecks across infrastructure, data access and application architecture to improve performance under load.',
    'Review the separation between infrastructure and business logic when planning improvements.',
  ],
  'cms-service': [
    'Plan your content architecture and marketing data for B2B publishing.',
    'We organize digital assets, their sources and publishing destinations so teams can maintain and reuse content across channels.',
    'Inventory product specifications, company and partner records, authors, testimonials and service information.',
  ],
  'private-cloud-application-deployment': [
    'Deploy and maintain applications in a private cloud.',
    'We provide image repositories and deployment services for private clouds, including environments with limited network access and strict compliance requirements.',
  ],
  'cloud-native-architecture': [
    'Design highly available cloud-native applications.',
    'We help teams redesign application platforms around maintainable services, automated delivery and the ability to scale.',
    'Identify delivery constraints and business priorities before selecting infrastructure and application components.',
  ],
  purchasing: [
    'Find software suppliers and coordinate procurement and prepayment.',
    'We help organizations follow procurement requirements when evaluating and buying software from multiple vendors.',
    'Confirm vendor onboarding, the list of products and settlement terms.',
  ],
}
export const introductions = {
  'the-professional-service-for-elmo-b2b-marketech-in-china':
    'Elmo uses WordPress to publish product literature, case studies and technical articles for manufacturing customers. This project adapted the company’s B2B content marketing infrastructure for China.',
  automation:
    'Select an automation tool such as n8n from the application catalog. Map repetitive tasks, connect the required services, and test a pilot workflow before rolling it out across the organization.',
  mingdao:
    'Mingdao lets teams create business applications for sales, HR and purchasing without writing code. This case examines how cloud distribution helps a low-code vendor reach new customers.',
  'nantong-stalford-international-school-website-service':
    'The school and Websoft9 improved its multilingual WordPress site by removing broken links and loops, optimizing infrastructure, using a CDN, limiting image sizes and separating static content from dynamic requests.',
  'business-logic-in-the-digital-age':
    'This essay explores how digital technology changes the ways people exchange goods and services, and how economic incentives and culture shape those changes.',
  'why-do-enterprises-need-to-rely-on-external-brains-for-digital':
    'Customer needs change rapidly. This article examines how outside expertise can help businesses respond to new requirements and choose tools for digital transformation.',
  'digital-supply-chain':
    'Start with a shared plan for procurement, inventory and partner data. Select applications such as Odoo, integrate the key workflows and establish ownership for data and operations.',
  'department-level-organizational-innovation':
    'Departments can use application templates to test new workflows within organizational constraints. Select a tool, validate a pilot and integrate it with existing systems before expanding.',
  operation:
    'High availability hosting combines infrastructure tools, consulting, implementation and ongoing operations. Select a suitable architecture, identify failure points and agree on a maintenance plan.',
}
export const featureCopy = {
  'paas-deployment':
    'Install Websoft9 online or offline, in public clouds, hybrid environments or networks isolated for compliance.',
  'paas-marketplace':
    'Choose from application templates for business operations, content management, analytics, low-code development and DevOps.',
  'paas-gui':
    'Start, restart, stop and remove applications or configure domains from the control panel.',
  'paas-automation': 'Automate deployment, certificate management, backups and monitoring.',
  'cloud-native-architecture':
    'Run scalable workloads in private, public and hybrid clouds using cloud-native application patterns.',
  'professional-support': 'Get technical support and customization for your application platform.',
  'paas-customizable':
    'Define your own cloud-native applications alongside the templates in the catalog.',
  'paas-security':
    'Use consistent controls, monitoring and automated policies to protect containerized applications.',
  'faq-pricing-freeversion':
    'The free edition does not include personal support. Report product defects on GitHub or choose a support plan for assistance.',
  'faster-time-to-market':
    'Give marketing teams direct access to the tools they need to launch campaigns and introduce products.',
  deployment:
    'Repeatable deployments help teams deliver changes faster and reduce configuration errors.',
  'faq-pricing-which-public':
    'Websoft9 is available on major cloud marketplaces, including Azure, AWS, Alibaba Cloud, Huawei Cloud and Tencent Cloud.',
  'cloud-agnostic':
    'Choose a public cloud or private infrastructure to fit your requirements without tying applications to one provider.',
  simple:
    'Manage applications through a straightforward interface that handles infrastructure tasks behind the scenes.',
  'team-and-users': 'Manage team membership and access permissions across departments.',
  'cloud-native-arc':
    'Work with specialists to match cloud-native technologies and products to your enterprise architecture.',
  'integrate-with-saas':
    'Connect applications hosted on Websoft9 to SaaS tools already used by your marketing team.',
}
export const sectionCopy = {
  'cloud-app-store-everything-you-need-is-here': [
    'Run open-source apps on your own cloud',
    'Choose from hundreds of applications. Deploy, manage and update them from one control panel.',
  ],
  'apps-lifecyle': ['Manage the application lifecycle'],
  'who-use-websoft9': ['Who uses Websoft9?'],
  'who-benefit': [
    'Built for every team',
    'Give each department access to the cloud applications it needs.',
  ],
  'cost-roi': [
    'Reduce operating costs',
    'Bring deployment and maintenance together in one application catalog.',
  ],
  'customer-testimonial': ['Customer stories'],
  'resource-study': ['Latest resources', 'Explore case studies, articles and white papers.'],
  'cloud-partner': ['Cloud partners'],
  'get-started': ['Get started', 'Deploy Websoft9 and explore the application catalog.'],
  'service-catalog': [
    'Professional services',
    'Get help planning and implementing your digital projects.',
  ],
  applications: [
    'Applications',
    'Find tools for business operations, collaboration, data and development.',
  ],
}
export const shortCopy = {
  martech: [
    'Manage marketing data, content creation and distribution with a shared set of applications.',
  ],
  'digtal-committee': [
    'Websoft9 helped establish the Digital Economy Committee in Changsha.',
    'The committee brings local businesses and technology organizations together to support digital adoption.',
  ],
  automation: ['Automate repetitive office tasks and connect business systems.'],
  'open-knowledge': [
    'Use collaborative tools to build an open knowledge base.',
    'Help teams share, maintain and improve knowledge while controlling access to sensitive information.',
  ],
  devops: [
    'Manage the software lifecycle from development and builds through delivery and monitoring.',
    'DevOps brings development and operations together with shared tooling and repeatable processes.',
  ],
  'software-supply-chain': [
    'Manage software compliance, security and costs.',
    'Software supply chains cover how software is sourced, delivered, maintained and used across an organization.',
  ],
  'higher-education': [
    'Provide consistent open-source environments for students and instructors.',
    'Shared lab environments help instructors teach, students experiment and researchers reproduce results.',
  ],
  'business-logic': ['From the information age to digital society'],
  '600-aigc': ['Generative AI for creators'],
  operation: ['Maintain service availability and reduce downtime through managed hosting.'],
  'nantong-stalford': [
    null,
    'The school uses a multilingual WordPress website to publish information and manage activities. The project improved site structure and performance.',
  ],
  'eam-factory': [
    null,
    'How small manufacturers can use equipment management to improve production efficiency.',
  ],
  'websoft9-2-3-0': [
    null,
    'Websoft9 2.3.0 removes the Cockpit dependency and introduces a standalone, single-container control panel.',
  ],
  'websoft9-was-listed': [null, 'PeerSpot included Websoft9 in its July 2026 PaaS buyer’s guide.'],
}
export const directoryCopy = {
  blog: 'Product guides and explainers',
  news: 'Company news and media coverage',
  video: 'Online videos',
  infographic: 'Infographics',
  report: 'Product and market research from industry analysts',
  whitepaper: 'Product information for prospective buyers',
  presentation: 'Product slide decks',
  solution: 'Applications for specific industries and roles, including CIOs and CEOs',
  license: 'One-time license fee',
  'on-demand': 'Work begins after the task is quoted and payment is received.',
  'man-hours': 'Labor billed by the hour',
  'man-days': 'Daily labor rate; travel is billed separately.',
  agile: 'Coordinate requirements, iterations and defects with shared reports.',
  alibabacloud: 'For the value beyond computing.',
  huaweicloud: 'Building the cloud foundation for an intelligent world.',
  'paas-opensource':
    'Websoft9 helps open-source contributors test and deliver the products they maintain.',
  'begin-from-creation':
    'Website performance and user experience influence customer trust. Start with how visitors use your site.',
  'product-download': '100 MB',
  'huawei-cloud-excellent-image-provider': 'Awarded in 2018',
  'business-process-outsourcing':
    'Combine industry experience and technology to improve business operations.',
  'operation-innovation':
    'Share Websoft9’s experience and methods for operating online services with other knowledge-based businesses.',
  'cloud-service':
    'A cloud-first strategy connects infrastructure decisions to business needs and the return on cloud investment.',
  'application-service': 'Implementation and outsourced maintenance for popular applications.',
  kingdee: 'Working to be a trusted enterprise services platform.',
  iboxchain: 'Connecting business services in an open digital ecosystem.',
  aladdin:
    'Research reagents for analytical science, advanced chemistry, life science and materials science.',
  wisenergy:
    'Digital transformation services for businesses and government organizations in China.',
  dstreaming: 'Analyze continuously arriving data and return results in real time.',
  teampassm: 'Store shared passwords on a server and access them through browser extensions.',
  'artifact-repository':
    'Manage packages in formats including Generic, Maven, npm, PyPI, Docker and Helm.',
  'ai-industry': 'An open-source tool for accessing multiple AI models through a common API.',
  scenes: 'What problems can Websoft9 help me solve?',
  'company-honor': 'Industry recognition',
  'service-cases': 'See how customers use professional services.',
  '6gPkAYHvWbEpnTTdhFJTWY': 'A compact, recognizable graphic, usually in vector format.',
  '4Ko93rZEX0AMyAT8wntdRL': 'A larger image illustrating a scene or context.',
  '3INm4lpPpkAcADwSkUy0fa': 'A compressed archive, usually ZIP or RAR.',
}
