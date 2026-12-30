# 网站架构优化规划

我看了一下目前仓库的架构、数据模型、前端实现和 GitHub Actions。我认为现在正是做一次**官网架构系统化升级**的好时机。

尤其是 Websoft9 已经从 Gatsby + Contentful 走向 Next.js + Payload + Cloudflare，技术栈已经基本确定，下一阶段应该重点解决的是：

- 新增一个页面的成本有多高？
- 新增一种业务数据，需要修改多少地方？
- 运营人员能否独立完成大部分页面的搭建和发布？
- AI 能否遵循统一规范，持续开发高质量的页面和组件？
- 如何保证内容更新、代码更新、数据库变更都可以安全发布？

我建议把这个网站作为一个长期演进的**企业数字化内容平台**来设计。

---

# 一、整体架构

建议从五个方面进行优化：

| 领域 | 核心目标 | 优先级 |
|---|---|---|
| Data Modeling 数据建模 | 数据标准化、结构化、可复用 | P0 |
| Page Architecture 页面架构 | 页面可编排、可配置 | P0 |
| Design System 设计系统 | 视觉统一、组件复用 | P0 |
| Engineering 工程架构 | 模块解耦、开发规范、AI 友好 | P1 |
| DevOps 交付体系 | 自动化测试、预览、发布和回滚 | P1 |

整体架构建议如下：

```mermaid
flowchart TB
    subgraph Business["业务与内容"]
        Product[Product]
        Service[Service]
        Resource[Resource]
        Solution[Solution]
        Organization[Organization]
    end

    subgraph CMS["Payload CMS"]
        Entity[业务实体]
        Content[内容资产]
        Page[页面编排]
        Global[全局配置]
    end

    subgraph Data["Data Access Layer"]
        Query[数据查询]
        Adapters[数据源适配]
        ViewModel[View Model]
    end

    subgraph Frontend["Next.js Frontend"]
        Layout[Layout]
        Template[Template]
        Section[Section]
        Component[Component]
        Primitive[UI Primitive]
    end

    subgraph Design["Design System"]
        Tokens[Design Tokens]
        Theme[Theme]
    end

    Business --> CMS
    CMS --> Data
    Data --> Frontend
    Layout --> Template --> Section --> Component --> Primitive
    Design --> Frontend
```

DevOps、测试、国际化、SEO、性能监控贯穿整个体系。

技术栈方面，我建议继续沿用现有的 **Option B**，暂时没有必要引入新的基础设施。

---

# 二、数据建模：重新划分数据的职责

## 2.1 当前存在的问题

目前的 `cms/src/collections/Publishing.ts` 已经有了这些模型：

```text
pages
sections
features
menus
assets
```

方向是正确的，但还有比较明显的 Contentful 历史模型痕迹。

例如当前 Section：

```text
Section
├── kinds[]
├── subtitle
├── backgroundImage
├── mediaUrl
├── buttons[]
├── links[]
├── inputs[]
└── items[]
    ├── features
    ├── organizations
    ├── people
    ├── resources
    ├── sections
    ├── products
    └── services
```

这个模型非常灵活，但随着网站规模扩大，会出现一些问题：

- 一个 Section 可以包含太多种类的数据。
- `kinds` 是数组，但当前渲染逻辑主要使用第一个值。
- 不同类型的 Section 缺少独立的字段约束。
- Section 可以递归引用 Section，增加了维护复杂度。
- Pricing 甚至使用按钮的 `label` 和 `url` 表达价格信息。
- CMS 编辑人员难以理解某种 Section 具体应该填写什么。

我建议逐步建立明确的数据分层。

## 2.2 将数据划分为四类

| 数据类型 | 英文名称 | 示例 | 特点 |
|---|---|---|---|
| 业务实体 | Domain Entity | Product、Service、Organization | 有独立业务身份 |
| 内容资产 | Content Asset | Article、Feature、Testimonial、Media | 可以跨页面复用 |
| 页面编排 | Composition | Page、Section、Navigation | 决定内容如何组合 |
| 全局配置 | Global Settings | Site Settings、Header、Footer | 全站共享 |

建议的 Payload 管理后台分组：

```text
Payload CMS
│
├── Business
│   ├── Products
│   ├── Catalogs
│   ├── Services
│   ├── Organizations
│   └── People
│
├── Content
│   ├── Resources
│   ├── Features
│   ├── Testimonials
│   ├── FAQs
│   └── Assets
│
├── Taxonomy
│   ├── Tags
│   ├── Industries
│   ├── Audiences
│   ├── Licenses
│   └── Resource Types
│
├── Website
│   ├── Pages
│   ├── Shared Sections
│   ├── Menus
│   └── Redirects
│
├── Globals
│   ├── Site Settings
│   ├── Header
│   ├── Footer
│   └── SEO Defaults
│
└── System
    ├── Users
    ├── Content Reviews
    └── Media
```

这是建议的目标结构，有些 Collection 已经存在，有些需要根据实际复用需求新增。

## 2.3 数据建模的核心原则

建议确定以下长期规则：

1. **一个业务实体只有一个数据源。**
2. 使用稳定的 `key` 或 `slug` 建立业务身份。
3. 使用 Relationship 表达实体关系。
4. 内容与展示样式分离。
5. 数据库不保存可以通过查询计算得到的结果。
6. 国际化只作用于需要翻译的字段。
7. 外部业务系统的数据通过 DAL 接入。
8. CMS 中的字段应该使用业务语义命名。

例如，一个 Product 在不同地方可以展示为：

```text
Product
   │
   ├── ProductCard
   ├── ProductLogo
   ├── ProductListItem
   ├── ProductComparison
   ├── ProductHero
   └── ProductDetail
```

这些展示形式共享同一个 Product 实体。

这对于 Websoft9 尤其重要，因为未来产品数据可能还会来自应用仓库、ERP、CRM 等系统。

---

# 三、页面架构：Page → Section → Component

这是我认为本次优化中最值得投入的部分。

建议将你提出的三个层次扩展成五个层次。

```text
Page
  └── Template
        └── Section
              └── Component
                    └── Primitive
```

另外，Layout 负责跨页面共享的整体框架。

## 3.1 每个层次的职责

| 层次 | 职责 | 示例 | CMS 可配置 |
|---|---|---|---|
| Layout | 全站框架 | Header、Footer、Navigation | 部分 |
| Page | 路由、SEO、数据入口 | Home、About、Pricing | 是 |
| Template | 页面结构与业务约束 | ProductDetail、ArticleDetail | 有限 |
| Section | 独立的页面业务区块 | Hero、FAQ、FeatureGrid | 是 |
| Component | 可复用的功能组件 | ProductCard、PriceCard | 间接 |
| Primitive | 基础 UI 元素 | Button、Badge、Input | 否 |

例如首页：

```text
HomePage
│
├── Header
│
├── HeroSection
│   ├── Heading
│   ├── Description
│   ├── ButtonGroup
│   └── ProductOrbit
│
├── LogoCloudSection
│   └── Logo
│
├── FeatureGridSection
│   └── FeatureCard
│       ├── Icon
│       ├── Heading
│       └── Text
│
├── ProductShowcaseSection
│   ├── CategoryTabs
│   └── ProductCard
│
├── SolutionSection
│   └── SolutionCard
│
├── TestimonialSection
│   └── TestimonialCard
│
├── FAQSection
│   └── Accordion
│
├── CTASection
│   └── ButtonGroup
│
└── Footer
```

其中 Section 是内容运营人员和前端开发人员之间最重要的协作边界。

---

## 3.2 页面应该分为三种类型

我不建议所有页面都通过自由拖拽搭建。

对 Websoft9 来说，混合模式更合适。

| 页面类型 | 实现方式 | 典型页面 |
|---|---|---|
| 营销页面 | CMS 自由编排 Section | 首页、关于我们、合作伙伴、活动页 |
| 实体详情页面 | 固定 Template + 可选 Section | 产品详情、服务详情、文章详情 |
| 功能页面 | 代码主导 | 搜索、应用商店、表单、用户中心 |

### A. 营销页面

运营人员可以在 Payload 中：

- 新建页面
- 填写 SEO
- 添加 Section
- 调整 Section 顺序
- 选择关联内容
- 编辑多语言内容
- 预览并发布

理想状态下，使用已有 Section 创建一个新营销页面，不需要开发人员参与。

### B. 实体详情页面

例如：

```text
/apps/wordpress
/apps/mysql
/apps/gitlab
```

它们共享一个 `ProductDetailTemplate`。

```text
ProductDetailTemplate
├── ProductHero
├── ProductOverview
├── ProductScreenshots
├── ProductSpecifications
├── DeploymentOptions
├── RelatedResources
├── RelatedProducts
├── FAQ
└── CTA
```

新增产品只需要增加 Product 数据，无需新建对应 Page。

### C. 功能页面

例如应用商店：

```text
/apps
├── Search
├── Filters
├── CategoryNavigation
├── ProductGrid
└── Pagination
```

这类页面的交互、查询、状态管理由代码控制，CMS 提供相关业务数据和营销内容。

---

# 四、Section 建模：充分利用 Payload Blocks

这是一个关键的技术决策。

我建议采用 **Payload Blocks + Shared Sections** 的混合模式。

## 4.1 三种方案对比

| 方案 | 优点 | 缺点 |
|---|---|---|
| 通用 Section Collection（当前） | 灵活、容易引用 | 字段语义弱、约束少 |
| Payload Blocks | 类型明确、编辑体验好 | 跨页面复用需要额外设计 |
| Blocks + Shared Sections | 类型明确、支持复用 | 初期设计工作较多 |

推荐第三种。

## 4.2 Page 数据结构

概念上可以设计成：

```yaml
Page:
  key: home
  slug: /
  title: Websoft9
  seo:
    title: ...
    description: ...
    image: ...

  layout:
    - blockType: hero
      headline: ...
      description: ...
      actions: ...

    - blockType: logoCloud
      organizations: ...

    - blockType: featureGrid
      features: ...

    - blockType: productShowcase
      products: ...

    - blockType: sharedSection
      reference: global-contact-cta
```

每种 Block 都有自己的字段定义、校验规则和对应的前端渲染组件。

页面结构在不同语言间共享，标题、描述、按钮等编辑内容按语言维护。

## 4.3 Section 类型库

建议第一阶段控制在 12～16 种核心 Section，覆盖大部分官网场景。

| Section | 用途 | 主要数据 |
|---|---|---|
| Hero | 首屏价值主张 | 标题、描述、媒体、CTA |
| LogoCloud | 客户与合作伙伴 | Organizations |
| FeatureGrid | 功能及优势 | Features |
| MediaText | 图文介绍 | 文案、图片、视频 |
| ProductGrid | 产品展示 | Products |
| ServiceGrid | 服务展示 | Services |
| ResourceGrid | 文章与资源 | Resources |
| SolutionGrid | 解决方案 | Solutions 类型资源 |
| Pricing | 价格方案 | Offers、Plans |
| Comparison | 功能比较 | 比较项、关联实体 |
| Stats | 数据与成就 | 数值、单位、说明 |
| Testimonials | 客户评价 | People、Organizations |
| FAQ | 常见问题 | Questions、Answers |
| CTA | 转化引导 | 文案、Actions |
| ContactForm | 需求收集 | 表单类型、引导文案 |
| RichContent | 长文本内容 | Markdown / Rich Text |

每个 Section 建议拥有四个明确的定义：

```text
HeroSection
├── Schema       CMS 字段定义
├── Data         数据解析与转换
├── Component    React 展示组件
└── Test         测试与示例
```

## 4.4 Section 支持有限的展示变体

例如 Hero：

```text
Hero
├── Centered
├── Split
├── Product
└── Minimal
```

后台可以选择具有明确用途的展示变体，前端负责实现具体样式。

不建议在 CMS 中开放：

- CSS Class
- 任意颜色值
- 任意字号
- 任意 Margin / Padding
- 自定义 JavaScript
- 任意层级的组件嵌套

现有规范也明确要求不持久化组件样式。若后续确实需要编辑人员选择展示变体，建议先明确允许的语义选项，并同步更新规范。

---

# 五、组件体系与 Design System

目前的 `cms/src/app/(site)/[lang]/Site.tsx` 承担了很多职责。

我看到里面已经包含：

- Section 渲染
- Hero 渲染
- 产品卡片
- 服务卡片
- 资源卡片
- 嵌套关系处理
- 不同 Section 类型的条件判断
- 部分首页产品选择逻辑

随着页面增加，这个文件会越来越难以维护。

建议建立独立的组件体系。

## 5.1 前端目录结构

建议在现有 `cms/` 中逐步调整：

```text
cms/src/
│
├── app/
│   ├── (site)/
│   │   └── [lang]/
│   └── (payload)/
│
├── collections/             # 业务数据模型
│
├── blocks/                  # Payload Blocks 定义
│   ├── Hero.ts
│   ├── FeatureGrid.ts
│   ├── ProductGrid.ts
│   └── CTA.ts
│
├── globals/                 # 全局内容配置
│
├── sections/                # 页面区块
│   ├── Hero/
│   ├── FeatureGrid/
│   ├── ProductGrid/
│   ├── Pricing/
│   ├── FAQ/
│   └── registry.ts
│
├── templates/               # 业务页面模板
│   ├── ProductDetail/
│   ├── ServiceDetail/
│   ├── ResourceDetail/
│   └── MarketingPage/
│
├── components/
│   ├── ui/                  # 基础 UI
│   ├── cards/               # 业务卡片
│   ├── navigation/
│   ├── forms/
│   ├── layout/
│   └── shared/
│
├── data/                    # DAL
│   ├── products/
│   ├── services/
│   ├── resources/
│   ├── pages/
│   └── sources/
│
├── styles/
│   ├── tokens.css
│   ├── typography.css
│   ├── globals.css
│   └── themes.css
│
├── lib/
├── i18n/
└── migrations/
```

不需要立即引入 Monorepo 或独立 npm 组件包。在当前规模下，单应用内部模块化已经可以解决大部分问题。

## 5.2 Design Tokens

建立网站统一的视觉基础：

```text
Design Tokens
│
├── Color
│   ├── Brand
│   ├── Neutral
│   ├── Background
│   ├── Text
│   └── Semantic
│
├── Typography
│   ├── Display
│   ├── Heading
│   ├── Body
│   └── Caption
│
├── Spacing
├── Radius
├── Shadow
├── Container
├── Breakpoint
└── Motion
```

例如 CSS：

```css
:root {
  --color-brand-primary: ...;
  --color-text-primary: ...;
  --color-text-muted: ...;
  --color-surface-default: ...;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;

  --container-max-width: 1280px;
}
```

这样未来即使要重新设计整个站点的视觉风格，也能集中修改基础设计规则。

## 5.3 建立 Section Registry

页面渲染通过统一注册表完成。

概念示例：

```tsx
const sectionRegistry = {
  hero: HeroSection,
  featureGrid: FeatureGridSection,
  productGrid: ProductGridSection,
  pricing: PricingSection,
  faq: FAQSection,
  cta: CTASection,
}
```

页面只负责：

```tsx
<RenderSections sections={page.layout} />
```

新增一种 Section 时，开发工作集中在以下几步：

1. 定义 Payload Block。
2. 定义数据结构和解析逻辑。
3. 编写 React Section。
4. 注册 Section。
5. 增加示例和测试。

这个模式也非常适合 AI 辅助开发。

---

# 六、数据访问层：让前端与 CMS 解耦

目前项目已经有 DAL，这是非常值得保留的设计。

建议进一步规范为：

```mermaid
flowchart LR
    A[Payload CMS] --> D[Source Adapters]
    B[App Registry] --> D
    C[ERP / CRM] --> D
    D --> E[Domain Queries]
    E --> F[View Models]
    F --> G[Templates / Sections]
    G --> H[Components]
```

例如 ProductCard 只需要：

```ts
interface ProductCardData {
  key: string
  title: string
  description?: string
  logo?: string
  href: string
  tags: string[]
}
```

不用了解 Payload Product 有多少字段，也无需知道数据来自哪里。

建议给各层设定明确的数据访问权限：

| 模块 | 可以访问 DAL | 可以直接访问 Payload |
|---|---:|---:|
| Page | ✅ | ❌ |
| Template | ✅ | ❌ |
| Server Section | ✅ | ❌ |
| Component | ❌ | ❌ |
| UI Primitive | ❌ | ❌ |
| DAL Source Adapter | — | ✅ |

进一步可以在 DAL 中统一处理：

- 国际化及语言回退
- URL 生成
- 缓存
- 数据投影
- 外部数据源合并
- 空值处理
- 关联数据批量查询

特别要注意 Section 编排后的 N+1 查询问题，避免一个首页因为包含十几个 Section，就重复执行大量数据库查询。

---

# 七、DevOps：代码、数据、内容三条交付流程

我认为官网类项目的 DevOps 应该明确区分三类变更。

| 变更类型 | 示例 | 是否需要代码部署 |
|---|---|---|
| Code | 新组件、新功能、样式修改 | 是 |
| Schema | 新 Collection、新字段 | 是，涉及数据库迁移 |
| Content | 修改文案、新增产品、调整页面 | 原则上不需要 |

这三类变更的发布和回滚机制应该分别设计。

## 7.1 环境规划

建议建立以下环境：

| 环境 | 用途 | 数据库 |
|---|---|---|
| Local | 本地开发 | Local D1 |
| Preview | PR 页面预览 | 隔离的测试数据或独立 D1 |
| Staging | 集成测试、业务验收 | Staging D1 |
| Production | 正式网站 | Production D1 |

Cloudflare 已经能够支撑这样的架构，不需要额外引入 Kubernetes 等基础设施。

## 7.2 CI/CD 流程

```mermaid
flowchart TD
    A[Feature Branch] --> B[Pull Request]
    B --> C[Lint + Type Check]
    C --> D[Unit Tests]
    D --> E[Schema Validation]
    E --> F[Build Worker]
    F --> G[Preview Deployment]
    G --> H[E2E + Visual Tests]
    H --> I[Review]
    I --> J[Merge Main]
    J --> K[Staging]
    K --> L[Production Approval]
    L --> M[Backup / Recovery Check]
    M --> N[Compatible DB Migration]
    N --> O[Deploy Worker]
    O --> P[Smoke Tests]
    P --> Q[Monitoring]
```

### 当前有一个值得优先解决的问题

我检查了：

- `.github/workflows/cms_deploy.yml`
- `cms/package.json`
- `specs/architecture.md`

架构文档描述的是先执行数据库迁移，再发布应用。

但实际部署流程是：

```text
Lint
  ↓
Deploy Worker
  ↓
Ensure PAYLOAD_SECRET
  ↓
Apply D1 migrations
```

这意味着如果新版本 Worker 依赖新增字段，而数据库迁移尚未完成，可能出现短暂的运行错误。

建议采用 **Expand → Deploy → Contract** 的数据库演进策略：

```text
1. Expand
   添加兼容旧版本的新字段、新表

2. Deploy
   发布兼容新旧数据结构的代码

3. Backfill
   完成历史数据转换与验证

4. Contract
   在后续版本移除旧字段和旧逻辑
```

同时将数据库恢复方案和应用回滚方案分开管理。

## 7.3 内容发布流程

建议充分利用 Payload 的草稿、版本和预览能力：

```text
编辑内容
   ↓
Save Draft
   ↓
Live Preview
   ↓
内容校验
   ↓
Review
   ↓
Publish
   ↓
Cache Revalidation
   ↓
线上生效
```

对于官网来说，内容发布的频率通常会高于代码发布。

当前架构已经有 DAL 缓存与 Cloudflare HTML 缓存，后续需要明确：

- 修改一个 Product，哪些页面受影响？
- 修改一个 Shared Section，哪些页面需要刷新？
- 修改 Header，是否需要全站刷新？
- 中英文内容如何分别刷新？
- 内容发布后多久能够对外可见？

建议建立内容依赖与缓存失效机制，并保留 TTL 作为兜底。

---

# 八、测试体系

目前项目已经有 `make test`、CMS 本地化检查等基础能力。

建议逐步补充以下测试：

| 测试 | 推荐工具或方式 | 验证内容 |
|---|---|---|
| Schema Test | Node Test / Vitest | 数据模型、字段约束 |
| Unit Test | Vitest | DAL、转换函数、路由 |
| Component Test | Testing Library | 组件交互 |
| Component Preview | Storybook 或内部展示页 | 组件及 Section 示例 |
| Visual Regression | Playwright | 页面视觉变化 |
| E2E | Playwright | 搜索、导航、表单 |
| Accessibility | axe | 无障碍 |
| Performance | Lighthouse CI | 性能及体验 |
| SEO Test | 自定义脚本 | Metadata、Canonical、Sitemap |
| Content Test | 自定义脚本 | 翻译缺失、断链、无效引用 |
| Migration Test | Local D1 | 数据库升级与回滚 |

其中 **Content Test** 对 Websoft9 很有价值。

可以自动检查：

```text
✓ Product 是否缺少 Logo
✓ 页面是否缺少 SEO Title
✓ 中英文翻译是否完整
✓ Section 是否存在失效引用
✓ Menu 是否存在循环引用
✓ 内部链接是否能够访问
✓ Product 是否缺少分类
✓ URL 是否发生冲突
✓ 图片是否缺少 Alt
✓ 价格是否具备明确的币种和市场
```

可以将部分检查放在 CMS 发布前，部分放在 CI 和定期巡检任务中。

---

# 九、面向 AI 开发的工程规范

考虑到你已经在使用 AI Agent，我认为应该将 AI 可维护性作为一个明确的架构目标。

目前项目已经有：

```text
AGENTS.md
.agents/skills/
specs/
Makefile
```

基础很好，可以继续完善。

我建议扩展为：

```text
specs/
├── business-brief.md
├── prd.md
├── architecture.md
├── content-model.md
├── page-architecture.md
├── section-catalog.md
├── design-system.md
├── data-access.md
├── internationalization.md
├── seo.md
├── testing.md
└── devops.md
```

对应的项目级 Skills 可以逐步补充：

| Skill | 用途 |
|---|---|
| `content-modeling` | 已有，管理数据建模 |
| `page-development` | 新建页面 |
| `section-development` | 新建 Section |
| `component-development` | 开发 UI 组件 |
| `design-system` | 遵循设计规范 |
| `data-access` | DAL 开发 |
| `seo` | SEO 规范 |
| `website-testing` | 页面测试 |
| `deployment` | 发布流程 |

最终希望达到这样的开发体验：

> 帮我增加一个 AI Infrastructure 解决方案页面，复用现有 Hero、FeatureGrid、ProductGrid、FAQ 和 CTA，支持中英文。

AI Agent 应该能够：

1. 理解现有内容模型。
2. 找到可复用的 Section。
3. 判断是否需要新增组件。
4. 使用现有 Design Tokens。
5. 配置页面数据。
6. 验证双语内容。
7. 完成测试和预览。

已有的 Section 足够时，这个需求甚至可以完全通过 CMS 完成。

---

# 十、建议的实施路线

我不建议一次性重构整个网站。可以选择几个有代表性的页面，逐步验证架构。

| 阶段 | 工作内容 | 交付成果 |
|---|---|---|
| Phase 0 | 现状盘点 | 页面清单、数据模型清单、Section 清单、技术债 |
| Phase 1 | 架构与规范设计 | 数据职责、页面规范、组件规范、发布策略 |
| Phase 2 | Design System | Tokens、基础 UI、公共组件 |
| Phase 3 | Section 体系 | Blocks、Registry、共享 Section |
| Phase 4 | 示例页面 | 首页、产品详情、解决方案页 |
| Phase 5 | DevOps 完善 | CI、Preview、Staging、迁移与回滚 |
| Phase 6 | 全站迁移 | 历史数据转换、页面迁移、旧逻辑清理 |

其中基础 CI 检查和数据库发布风险应提前处理，与其他阶段并行推进。

建议选择以下四个页面作为架构验证的样板：

| 页面 | 验证目标 |
|---|---|
| 首页 Home | 营销页面自由编排能力 |
| 产品详情 Product Detail | 业务数据建模和模板能力 |
| 应用商店 Apps | 动态查询、筛选、分页、性能 |
| 解决方案 Solution | 内容、业务实体与营销 Section 的组合能力 |

这四个页面能够覆盖官网大部分架构场景。

---

# 十一、我的核心建议

如果让我负责这个项目的整体技术架构，我会坚持以下决策：

| 决策项 | 建议 |
|---|---|
| 技术栈 | 保留 Next.js + Payload + Cloudflare |
| 仓库管理 | 保留单仓库、单全栈应用 |
| 数据建模 | 业务实体、内容资产、页面编排、全局配置分离 |
| 页面搭建 | Payload Blocks + Shared Sections |
| 页面体系 | 营销页面、实体模板、功能页面三种模式 |
| 组件体系 | Layout → Page → Template → Section → Component → Primitive |
| 样式体系 | Design Tokens + CSS Modules |
| 数据访问 | 统一 DAL + View Model |
| 国际化 | 实体共享、编辑字段本地化 |
| 内容发布 | Draft + Preview + Review + Publish |
| DevOps | GitHub Actions + Cloudflare 多环境 |
| AI 开发 | Specs + Skills + Component Registry |

**我建议我们下一步先做一次完整的架构盘点，重点讨论数据模型与页面编排之间的关系。**

因为这两个问题会直接决定后面的组件设计、CMS 编辑体验、数据迁移和 DevOps 实现。

尤其有一个方向值得优先确定：

> **你希望未来的 Websoft9 官网，在多大程度上由 CMS 驱动？**

| 模式 | 运营人员能力 | 开发人员职责 |
|---|---|---|
| A. 内容驱动 | 修改文案、图片、业务数据 | 负责所有页面布局 |
| **B. 区块驱动（推荐）** | 自由组合已有 Section，独立创建营销页面 | 负责模板、Section、组件和设计系统 |
| C. 可视化建站 | 自由布局、调整样式、组合组件 | 负责搭建完整的页面编辑器 |

**我的选择是 B。** 它能够兼顾运营效率、设计一致性、代码质量和 AI 开发效率，也非常适合目前 Websoft9 的业务特点和现有技术架构。

以上是基于当前仓库的初步架构审阅和规划，尚未修改任何代码、数据库或配置，也还没有完成全站逐页盘点。
