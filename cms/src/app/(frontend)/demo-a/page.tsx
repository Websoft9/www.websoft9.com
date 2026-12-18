import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import styles from './demo-a.module.css'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'CloudLaunch — 云原生应用交付平台（Demo A）',
  description:
    '方案 B 静态页示例：Next.js SSG 构建期生成，展示云原生应用一键部署、多集群纳管与自动化运维。',
  keywords: 'Websoft9, 云原生, SaaS, Next.js, SSG, 演示页面',
}

const features = [
  {
    icon: (
      <>
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 21h14" />
      </>
    ),
    title: '一键部署云原生应用',
    text: '300+ 预集成应用模板，自动完成依赖检查、环境初始化与上线发布，几分钟即可交付。',
  },
  {
    icon: (
      <>
        <rect x="3" y="4" width="18" height="6" rx="2" />
        <rect x="3" y="14" width="18" height="6" rx="2" />
        <path d="M7 7h.01M7 17h.01" />
      </>
    ),
    title: '多集群统一纳管',
    text: 'AWS、Azure、阿里云与私有云环境统一接入，一个控制台管理所有应用与资源。',
  },
  {
    icon: (
      <>
        <path d="M12 20V10" />
        <path d="M18 20V4" />
        <path d="M6 20v-4" />
      </>
    ),
    title: '自动化运维与可观测',
    text: '内置监控告警、日志聚合、自动备份与扩缩容策略，让团队专注业务而不是救火。',
  },
  {
    icon: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    title: '企业级安全合规',
    text: '细粒度 RBAC、操作审计、密钥托管与镜像扫描，满足企业安全与合规要求。',
  },
  {
    icon: (
      <>
        <path d="m8 6-6 6 6 6" />
        <path d="m16 6 6 6-6 6" />
        <path d="m13 4-2 16" />
      </>
    ),
    title: '开放 API 与 Webhook',
    text: '完善的 REST API、CLI 与 Webhook 事件，无缝融入现有 CI/CD 与 DevOps 流程。',
  },
  {
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10" />
        <path d="M15.5 9.5c-.7-.8-1.9-1.3-3.5-1.3-2 0-3.5 1-3.5 2.4 0 3.2 7 1.6 7 4.8 0 1.4-1.5 2.4-3.5 2.4-1.6 0-2.8-.5-3.5-1.3" />
      </>
    ),
    title: '成本洞察与优化',
    text: '按项目、环境和应用维度实时统计资源用量与费用，发现闲置资源并给出优化建议。',
  },
]

const logos = ['Acme Cloud', 'NovaTech', 'Skyline', 'DataForge', 'Orbit', 'Pulse']

const stats = [
  { value: '10,000+', label: '企业客户选择' },
  { value: '99.99%', label: '服务可用性 SLA' },
  { value: '5 分钟', label: '平均部署耗时' },
  { value: '40+', label: '全球加速节点' },
]

const steps = [
  {
    title: '选择应用模板',
    text: '从应用市场挑选所需软件，或导入自定义 Helm Chart 与 Docker Compose 项目。',
    lines: [
      { tone: 'prompt', text: '$ websoft9 app search wordpress' },
      { tone: 'dim', text: '✓ wordpress 6.5  (official, verified)' },
      { tone: 'dim', text: '✓ mysql 8.0     (dependency)' },
    ],
  },
  {
    title: '配置环境与资源',
    text: '按向导设置域名、规格、存储与网络策略，平台自动生成可审计的部署计划。',
    lines: [
      { tone: 'prompt', text: '$ websoft9 app plan wordpress' },
      { tone: 'dim', text: 'region: ap-singapore  |  replicas: 2' },
      { tone: 'dim', text: 'storage: 20Gi SSD    |  tls: auto' },
    ],
  },
  {
    title: '一键交付上线',
    text: '确认后自动执行部署、健康检查与域名证书签发，并持续监控运行状态。',
    lines: [
      { tone: 'prompt', text: '$ websoft9 app deploy wordpress' },
      { tone: 'ok', text: '✓ deployment succeeded in 2m 18s' },
      { tone: 'ok', text: '✓ https://blog.example.com is live' },
    ],
  },
]

const plans = [
  {
    name: 'Starter',
    desc: '适合个人开发者与小型团队快速验证想法',
    price: '¥0',
    period: '/ 月',
    features: ['3 个应用实例', '基础监控告警', '社区支持', '1 GB 备份存储'],
    featured: false,
  },
  {
    name: 'Growth',
    desc: '适合成长型企业与多环境交付团队',
    price: '¥299',
    period: '/ 月',
    features: ['50 个应用实例', '多集群纳管', '自动化备份与扩缩容', '工单支持', '审计日志'],
    featured: true,
  },
  {
    name: 'Enterprise',
    desc: '适合有合规与私有化部署要求的企业',
    price: '定制',
    period: '',
    features: ['无限应用实例', '私有化 / 混合云部署', 'SSO 与细粒度 RBAC', '专属客户成功经理', '99.99% SLA'],
    featured: false,
  },
]

export default function DemoAPage() {
  return (
    <div className={styles.page}>
      <div className={styles.glowOne} aria-hidden="true" />
      <div className={styles.glowTwo} aria-hidden="true" />

      <header className={styles.nav}>
        <div className={styles.container}>
          <div className={styles.navInner}>
            <Link href="/demo-a" className={styles.brand}>
              <span className={styles.brandMark}>W9</span>
              <span>CloudLaunch</span>
            </Link>
            <nav className={styles.navLinks} aria-label="主导航">
              <a href="#features">产品能力</a>
              <a href="#workflow">交付流程</a>
              <a href="#pricing">定价</a>
              <Link href="/demo-b">应用目录 →</Link>
            </nav>
            <div className={styles.navActions}>
              <Link href="/" className={styles.ghostLink}>
                CMS 首页
              </Link>
              <Link href="/demo-b" className={styles.primaryLink}>
                体验 AppHub
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div>
                <div className={styles.eyebrow}>
                  <span className={styles.eyebrowDot} />
                  Next.js + Payload · 方案 B · 静态页 Demo
                </div>
                <h1 className={styles.heroTitle}>
                  把云原生应用的交付，
                  <span className={styles.gradientText}>压缩到 5 分钟</span>
                </h1>
                <p className={styles.heroLead}>
                  CloudLaunch 为交付团队提供统一的应用目录、部署流水线与多集群治理能力。选择模板、确认资源、一键上线，剩下的交给平台。
                </p>
                <div className={styles.heroActions}>
                  <Link href="/demo-b" className={styles.ctaPrimary}>
                    浏览应用目录
                    <span aria-hidden="true">→</span>
                  </Link>
                  <a href="#workflow" className={styles.ctaGhost}>
                    查看交付流程
                  </a>
                </div>
                <p className={styles.heroNote}>
                  <span className={styles.renderBadge}>SSG</span>
                  该页面在构建期生成静态 HTML，由 CDN / Workers Assets 直接返回，不占用 Worker 渲染逻辑。
                </p>
              </div>

              <div className={styles.dashboard} aria-label="CloudLaunch 控制台预览">
                <div className={styles.dashTop}>
                  <span className={styles.dashDots}>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={styles.dashUrl}>console.cloudlaunch.dev/apps</span>
                </div>
                <div className={styles.dashBody}>
                  <aside className={styles.dashSide}>
                    <span className={styles.sideActive}>概览</span>
                    <span>应用实例</span>
                    <span>集群</span>
                    <span>监控</span>
                    <span>成本</span>
                  </aside>
                  <div className={styles.dashMain}>
                    <div className={styles.dashHeader}>
                      <div>
                        <strong>生产环境</strong>
                        <span>ap-singapore · 运行正常</span>
                      </div>
                      <span className={styles.dashPill}>✓ 全部健康</span>
                    </div>
                    <div className={styles.dashMetrics}>
                      <div>
                        <span>运行中应用</span>
                        <strong>24</strong>
                        <small>+3 本周</small>
                      </div>
                      <div>
                        <span>平均部署</span>
                        <strong>2m 18s</strong>
                        <small>-12% 环比</small>
                      </div>
                      <div>
                        <span>月度成本</span>
                        <strong>¥8,420</strong>
                        <small>节省 18%</small>
                      </div>
                    </div>
                    <div className={styles.dashChart}>
                      {[42, 55, 48, 68, 62, 78, 72, 88, 82, 94, 86, 98].map((height, index) => (
                        <span key={index} style={{ height: `${height}%` }} />
                      ))}
                    </div>
                    <div className={styles.dashRows}>
                      {[
                        ['WordPress', 'production', '运行中'],
                        ['PostgreSQL', 'production', '运行中'],
                        ['n8n', 'staging', '部署中'],
                      ].map(([name, env, status]) => (
                        <div key={name} className={styles.dashRow}>
                          <span className={styles.rowName}>{name}</span>
                          <span className={styles.rowTag}>{env}</span>
                          <span className={styles.rowStatus}>{status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.trusted}>
              <span>超过 10,000 家企业选择 CloudLaunch</span>
              <div className={styles.logoRow}>
                {logos.map((logo) => (
                  <span key={logo}>{logo}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.statsSection}>
          <div className={styles.container}>
            <div className={styles.statsGrid}>
              {stats.map((stat) => (
                <div key={stat.label} className={styles.statItem}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrow}>产品能力</span>
              <h2>从应用上架到稳定运行，全链路可治理</h2>
              <p>把重复的部署与运维工作沉淀为平台能力，让每个团队都能安全、快速地交付应用。</p>
            </div>
            <div className={styles.featureGrid}>
              {features.map((feature) => (
                <article key={feature.title} className={styles.featureCard}>
                  <span className={styles.featureIcon}>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {feature.icon}
                    </svg>
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="workflow" className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrow}>交付流程</span>
              <h2>三步完成应用上线</h2>
              <p>所有配置均生成可审计的部署计划，失败自动回滚，线上状态实时可见。</p>
            </div>
            <div className={styles.stepsGrid}>
              {steps.map((step, index) => (
                <article key={step.title} className={styles.stepCard}>
                  <span className={styles.stepNumber}>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <div className={styles.terminal}>
                    {step.lines.map((line) => (
                      <code key={line.text} className={styles[line.tone]}>
                        {line.text}
                      </code>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrow}>定价</span>
              <h2>灵活透明的团队方案</h2>
              <p>按实际使用的资源与实例计费，随时升级或降级。</p>
            </div>
            <div className={styles.pricingGrid}>
              {plans.map((plan) => (
                <article
                  key={plan.name}
                  className={`${styles.priceCard} ${plan.featured ? styles.priceCardFeatured : ''}`}
                >
                  {plan.featured && <span className={styles.popularTag}>最受欢迎</span>}
                  <h3>{plan.name}</h3>
                  <p className={styles.priceDesc}>{plan.desc}</p>
                  <div className={styles.priceAmount}>
                    <strong>{plan.price}</strong>
                    <span>{plan.period}</span>
                  </div>
                  <ul>
                    {plan.features.map((item) => (
                      <li key={item}>
                        <span aria-hidden="true">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/demo-b"
                    className={plan.featured ? styles.ctaPrimary : styles.priceButton}
                  >
                    开始体验
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className={styles.container}>
            <div className={styles.ctaCard}>
              <div>
                <h2>准备好交付下一个应用了吗？</h2>
                <p>访问 AppHub 应用目录，体验由 Payload CMS 与外部数据源共同驱动的实时目录页。</p>
              </div>
              <Link href="/demo-b" className={styles.ctaPrimary}>
                打开 AppHub
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerInner}>
            <span>© 2026 Websoft9 · CloudLaunch Demo</span>
            <span>方案 B：Next.js + Payload 同 Worker 部署 · Demo A 为静态页（SSG）</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
