'use client'

import React, { useEffect, useMemo, useState } from 'react'

import type { AppCatalogItem } from '@/data/types'
import styles from './demo-b.module.css'

interface CatalogClientProps {
  apps: AppCatalogItem[]
}

type DeployStage = 'idle' | 'deploying' | 'done'

export default function CatalogClient({ apps }: CatalogClientProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('全部')
  const [selected, setSelected] = useState<AppCatalogItem | null>(null)
  const [stage, setStage] = useState<DeployStage>('idle')

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const app of apps) {
      counts.set(app.category, (counts.get(app.category) ?? 0) + 1)
    }
    return [
      { name: '全部', count: apps.length },
      ...[...counts.entries()].map(([name, count]) => ({ name, count })),
    ]
  }, [apps])

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    return apps.filter((app) => {
      const matchCategory = category === '全部' || app.category === category
      if (!matchCategory) return false
      if (!keyword) return true
      return (
        app.name.toLowerCase().includes(keyword) ||
        app.tagline.toLowerCase().includes(keyword) ||
        app.tags.some((tag) => tag.toLowerCase().includes(keyword))
      )
    })
  }, [apps, category, query])

  useEffect(() => {
    if (stage !== 'deploying') return
    const timer = window.setTimeout(() => setStage('done'), 1600)
    return () => window.clearTimeout(timer)
  }, [stage])

  function openDeploy(app: AppCatalogItem) {
    setSelected(app)
    setStage('idle')
  }

  function closeModal() {
    setSelected(null)
    setStage('idle')
  }

  return (
    <>
      <div className={styles.toolbar}>
        <label className={styles.searchBox}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.2-3.2" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索应用名称、标签或简介…"
            aria-label="搜索应用"
          />
        </label>
        <div className={styles.categoryPills} role="tablist" aria-label="应用分类">
          {categories.map((item) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={category === item.name}
              className={`${styles.categoryPill} ${category === item.name ? styles.categoryPillActive : ''}`}
              onClick={() => setCategory(item.name)}
            >
              {item.name}
              <span>{item.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.resultMeta}>
        <span>
          共找到 <strong>{filtered.length}</strong> 个应用
        </span>
        {(query || category !== '全部') && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => {
              setQuery('')
              setCategory('全部')
            }}
          >
            清除筛选
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          <strong>没有匹配的应用</strong>
          <p>试试更换关键词或选择其他分类。</p>
        </div>
      ) : (
        <div className={styles.appGrid}>
          {filtered.map((app) => (
            <article key={`${app.source}-${app.key}`} className={styles.appCard}>
              <div className={styles.appTop}>
                <span
                  className={styles.appIcon}
                  style={{ background: app.gradient || 'linear-gradient(135deg, #38bdf8, #6366f1)' }}
                >
                  {app.icon}
                </span>
                <div className={styles.appIdentity}>
                  <div className={styles.appNameRow}>
                    <h3>{app.name}</h3>
                    {app.featured && <span className={styles.featuredTag}>推荐</span>}
                  </div>
                  <div className={styles.appMeta}>
                    <span>{app.category}</span>
                    <span>v{app.version}</span>
                  </div>
                </div>
              </div>

              <p className={styles.appTagline}>{app.tagline}</p>

              <div className={styles.appTags}>
                {app.tags.slice(0, 3).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className={styles.appFooter}>
                <div className={styles.appStats}>
                  <span title="评分">★ {app.rating.toFixed(1)}</span>
                  <span title="累计部署">↓ {app.deploys}</span>
                  <span className={app.status === 'online' ? styles.statusOnline : styles.statusMaintenance}>
                    {app.status === 'online' ? '● 可用' : '● 维护中'}
                  </span>
                </div>
                <button
                  type="button"
                  className={styles.deployButton}
                  onClick={() => openDeploy(app)}
                  disabled={app.status === 'maintenance'}
                >
                  {app.status === 'online' ? '一键部署' : '维护中'}
                </button>
              </div>

              <div className={styles.sourceRow}>
                <span className={app.source === 'payload' ? styles.sourcePayload : styles.sourceExternal}>
                  {app.source === 'payload' ? 'Payload CMS' : '外部应用源'}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {selected && (
        <div className={styles.modalOverlay} role="dialog" aria-modal="true" aria-label={`部署 ${selected.name}`}>
          <div className={styles.modalCard}>
            <div className={styles.modalHead}>
              <div className={styles.modalTitle}>
                <span
                  className={styles.appIcon}
                  style={{ background: selected.gradient || 'linear-gradient(135deg, #38bdf8, #6366f1)' }}
                >
                  {selected.icon}
                </span>
                <div>
                  <h3>{selected.name}</h3>
                  <p>
                    {selected.category} · v{selected.version}
                  </p>
                </div>
              </div>
              <button type="button" className={styles.closeButton} onClick={closeModal} aria-label="关闭">
                ×
              </button>
            </div>

            <p className={styles.modalDesc}>{selected.tagline}</p>

            {stage === 'idle' && (
              <>
                <div className={styles.fieldGrid}>
                  <label>
                    <span>应用名称</span>
                    <input type="text" value={`${selected.key}-prod`} readOnly />
                  </label>
                  <label>
                    <span>目标环境</span>
                    <select defaultValue="production">
                      <option value="production">Production</option>
                      <option value="staging">Staging</option>
                    </select>
                  </label>
                  <label>
                    <span>实例规格</span>
                    <select defaultValue="2c4g">
                      <option value="1c2g">1 vCPU / 2 GB</option>
                      <option value="2c4g">2 vCPU / 4 GB</option>
                      <option value="4c8g">4 vCPU / 8 GB</option>
                    </select>
                  </label>
                  <label>
                    <span>数据来源</span>
                    <input
                      type="text"
                      value={selected.source === 'payload' ? 'Payload CMS (Local API)' : '外部应用源 (DAL)'}
                      readOnly
                    />
                  </label>
                </div>
                <div className={styles.modalActions}>
                  <button type="button" className={styles.secondaryButton} onClick={closeModal}>
                    取消
                  </button>
                  <button type="button" className={styles.primaryButton} onClick={() => setStage('deploying')}>
                    确认部署
                  </button>
                </div>
              </>
            )}

            {stage === 'deploying' && (
              <div className={styles.deployProgress}>
                <div className={styles.progressTrack}>
                  <span className={styles.progressFill} />
                </div>
                <p>正在创建实例、初始化依赖并配置访问域名…</p>
              </div>
            )}

            {stage === 'done' && (
              <div className={styles.deployDone}>
                <span className={styles.doneIcon}>✓</span>
                <h4>部署成功（演示）</h4>
                <p>
                  {selected.key}-prod 已在 Production 环境就绪。该流程仅为前端演示，不会真正调用云端部署接口。
                </p>
                <button type="button" className={styles.primaryButton} onClick={closeModal}>
                  完成
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
