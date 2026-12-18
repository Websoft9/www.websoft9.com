import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { getAppCatalog } from '@/data/catalog'

import CatalogClient from './CatalogClient'
import styles from './demo-b.module.css'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'AppHub — 企业级应用目录（Demo B）',
  description:
    '方案 B 动态与静态混合示例：ISR 页面通过数据访问层聚合 Payload CMS 与外部数据源，支持应用筛选与一键部署演示。',
  keywords: 'Websoft9, 应用目录, AppHub, Payload CMS, ISR, 演示页面',
}

function formatGeneratedAt(iso: string) {
  try {
    return new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export default async function DemoBPage() {
  const catalog = await getAppCatalog()
  const generatedAt = formatGeneratedAt(catalog.generatedAt)

  return (
    <div className={styles.page}>
      <div className={styles.glowOne} aria-hidden="true" />
      <div className={styles.glowTwo} aria-hidden="true" />

      <header className={styles.nav}>
        <div className={styles.container}>
          <div className={styles.navInner}>
            <Link href="/demo-b" className={styles.brand}>
              <span className={styles.brandMark}>W9</span>
              <span>AppHub</span>
            </Link>
            <nav className={styles.navLinks} aria-label="主导航">
              <Link href="/demo-a">← CloudLaunch 静态页</Link>
              <Link href="/">CMS 首页</Link>
              <Link href="/admin">Payload Admin</Link>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
            <div className={styles.heroInner}>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowDot} />
                Next.js + Payload · 方案 B · ISR + 多源数据 Demo
              </span>
              <h1 className={styles.heroTitle}>
                企业级应用目录，
                <span className={styles.gradientText}>一个入口完成交付</span>
              </h1>
              <p className={styles.heroLead}>
                发现、评估并一键部署 300+ 经过验证的开源应用。本页面通过数据访问层同时聚合 Payload CMS 与外部应用源，展示方案 B 下静态页与动态数据共存的能力。
              </p>

              <div className={styles.statsRow}>
                <div className={styles.statCard}>
                  <strong>{catalog.apps.length}</strong>
                  <span>可部署应用</span>
                </div>
                <div className={styles.statCard}>
                  <strong>{catalog.cmsCount}</strong>
                  <span>来自 Payload CMS</span>
                </div>
                <div className={styles.statCard}>
                  <strong>{catalog.externalCount}</strong>
                  <span>来自外部数据源</span>
                </div>
                <div className={styles.statCard}>
                  <strong>ISR 60s</strong>
                  <span>增量静态再生</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.catalogSection}>
          <div className={styles.container}>
            <div className={styles.renderBar}>
              <div className={styles.renderInfo}>
                <span className={styles.renderBadge}>ISR</span>
                <p>
                  <strong>页面渲染信息：</strong>上次生成于 {generatedAt}（Asia/Shanghai），缓存过期后自动重新验证。
                  数据访问层聚合了 Payload CMS Local API 与外部应用源，新增数据源只需增加 adapter。
                </p>
              </div>
              <span className={styles.sourceNote}>渲染模式：Static + Revalidate</span>
            </div>

            {catalog.cmsCount === 0 && (
              <div className={styles.emptyBanner}>
                <strong>Payload CMS 暂无 products 数据</strong>
                <p>
                  当前展示的是外部应用源示例数据。请登录{' '}
                  <Link href="/admin">Payload Admin</Link>{' '}
                  在 Products 集合中新增一条记录，重新验证后即可在同一目录中看到来自 CMS 的应用。
                </p>
              </div>
            )}

            <CatalogClient apps={catalog.apps} />
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className={styles.container}>
            <div className={styles.ctaCard}>
              <div>
                <h2>想看看同项目的另一个渲染模式？</h2>
                <p>Demo A 是纯静态页面（SSG），构建期生成，不占用 Worker 渲染逻辑。</p>
              </div>
              <Link href="/demo-a" className={styles.ctaButton}>
                打开 CloudLaunch
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerInner}>
            <span>© 2026 Websoft9 · AppHub Demo</span>
            <span>方案 B：Next.js + Payload 同 Worker 部署 · Demo B 为 ISR 页面 + 多源 DAL</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
