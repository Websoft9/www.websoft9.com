import type { Locale } from '@/data/routes'
import type { ShopCopy } from '../_components/ShopView'

// Design-preview copy. Prices, checkout, garment specifications and delivery terms
// are intentionally omitted because they have not been approved yet.
export const draft: Record<Locale, ShopCopy> = {
  'en-US': {
    seoTitle: 'Websoft9 Logo Tee',
    seoDescription:
      'Three Websoft9 brand marks printed on a logo tee. Explore designs, colours and sizes for the current drop.',
    preview: 'Design preview',
    hero: {
      kicker: 'Websoft9 Merch',
      title: 'The Websoft9 logo tee.',
      description:
        'Three marks from the Websoft9 brand kit, printed on the front. Choose a design, colour and size for the current drop.',
      primaryLabel: 'Choose your tee',
      secondaryLabel: 'Brand resources',
      stageLabel: 'W9-TEE / 01',
      stageMeta: 'FRONT PRINT',
      artAlt: 'The Websoft9 logo tee in Cobalt with a white lockup print.',
      productName: 'The Logo Tee',
      productMeta: 'Lockup print · Cobalt',
    },
    config: {
      kicker: 'The drop',
      title: 'Build your tee',
      description: 'Pick a print, colour and size. The preview updates as you choose.',
      designLabel: 'Print',
      designs: [
        { key: 'mark', name: 'Symbol', note: 'The Websoft9 mark' },
        { key: 'wordmark', name: 'Wordmark', note: 'The Websoft9 wordmark' },
        { key: 'lockup', name: 'Lockup', note: 'Symbol and wordmark together' },
      ],
      colorLabel: 'Colour',
      colors: [
        { key: 'midnight', name: 'Midnight' },
        { key: 'paper', name: 'Paper' },
        { key: 'cobalt', name: 'Cobalt' },
        { key: 'mist', name: 'Mist' },
      ],
      sizeLabel: 'Size',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      quantityLabel: 'Quantity',
      decrease: 'Decrease quantity',
      increase: 'Increase quantity',
      add: 'Add to bag',
      added: 'Added {design} · {color} · {size} to your bag.',
      bagTitle: 'Your bag',
      bagEmpty: 'Your bag is empty.',
      remove: 'Remove',
      bagCountOne: '{n} item',
      bagCountOther: '{n} items',
      previewNotice:
        'This is a design preview. Pricing, checkout and delivery are not enabled yet.',
      stageLabel: 'Preview',
      stagePrintLabel: 'FRONT PRINT',
      sizeChip: 'Size',
      quantityChip: 'Qty',
      mockupAltTemplate: '{design} tee in {color}, size {size}',
    },
    notes: {
      kicker: 'From the brand kit',
      title: 'Three marks, one system',
      description:
        'The prints use the Websoft9 symbol, wordmark and lockup from the public brand kit. Colours and spacing follow the Deckplane design tokens.',
      linkLabel: 'Open brand resources',
      cards: [
        {
          key: 'mark',
          title: 'Symbol',
          body: 'The Websoft9 mark, on its own.',
        },
        {
          key: 'wordmark',
          title: 'Wordmark',
          body: 'The Websoft9 wordmark, centred on the chest.',
        },
        {
          key: 'lockup',
          title: 'Lockup',
          body: 'The symbol and wordmark set side by side.',
        },
      ],
    },
    faq: {
      kicker: 'Good to know',
      title: 'Before you choose',
      items: [
        {
          question: 'What is available?',
          answer:
            'The Websoft9 Logo Tee in three print styles, four colourways and sizes S to XXL.',
        },
        {
          question: 'Can I buy it now?',
          answer:
            'Not yet. This page is a design preview; pricing, payment and delivery are still being confirmed.',
        },
        {
          question: 'Do you offer team or bulk orders?',
          answer:
            'Yes. Tell us which designs, colours and sizes you need, and we will follow up.',
          linkLabel: 'Contact us',
        },
        {
          question: 'Where do the prints come from?',
          answer:
            'The marks come from the public Websoft9 brand kit. No third-party app logos are used.',
        },
      ],
    },
    cta: {
      kicker: 'Team orders',
      title: 'Planning a team order?',
      description:
        'Tell us which prints, colours and sizes you need and we will get back to you.',
      primaryLabel: 'Contact Websoft9',
      secondaryLabel: 'Back to the tee',
    },
  },
  'zh-CN': {
    seoTitle: 'Websoft9 标志 T 恤',
    seoDescription: '印有 Websoft9 品牌标志的 T 恤，提供三种图案、四种配色与 S–XXL 尺码。',
    preview: '设计预览',
    hero: {
      kicker: 'Websoft9 周边商城',
      title: 'Websoft9 标志 T 恤',
      description:
        '把 Websoft9 品牌规范中的三种标志印在 T 恤正面。选择图案、颜色与尺码，预览会同步更新。',
      primaryLabel: '选购 T 恤',
      secondaryLabel: '品牌资源',
      stageLabel: 'W9-TEE / 01',
      stageMeta: '正面印花',
      artAlt: '钴蓝色 Websoft9 标志 T 恤，正面印有白色组合标志。',
      productName: '标志 T 恤',
      productMeta: '组合款 · 钴蓝',
    },
    config: {
      kicker: '本次上架',
      title: '选择你的 T 恤',
      description: '选择图案、颜色和尺码，左侧预览会同步更新。',
      designLabel: '图案',
      designs: [
        { key: 'mark', name: '符号款', note: 'Websoft9 符号' },
        { key: 'wordmark', name: '字标款', note: 'Websoft9 字标' },
        { key: 'lockup', name: '组合款', note: '符号与字标横向组合' },
      ],
      colorLabel: '颜色',
      colors: [
        { key: 'midnight', name: '午夜蓝' },
        { key: 'paper', name: '纸白' },
        { key: 'cobalt', name: '钴蓝' },
        { key: 'mist', name: '雾灰' },
      ],
      sizeLabel: '尺码',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      quantityLabel: '数量',
      decrease: '减少数量',
      increase: '增加数量',
      add: '加入购物袋',
      added: '已将{design} · {color} · {size} 加入购物袋。',
      bagTitle: '购物袋',
      bagEmpty: '购物袋还是空的。',
      remove: '移除',
      bagCountOne: '{n} 件',
      bagCountOther: '{n} 件',
      previewNotice: '当前为设计预览，价格、结算与配送暂未开放。',
      stageLabel: '预览',
      stagePrintLabel: '正面印花',
      sizeChip: '尺码',
      quantityChip: '数量',
      mockupAltTemplate: '{design} T 恤，{color}，{size} 码',
    },
    notes: {
      kicker: '来自品牌规范',
      title: '三种标志，同一套规范',
      description:
        '印花取自公开品牌规范中的 Websoft9 符号、字标与组合标志，配色与留白遵循 Deckplane 设计令牌。',
      linkLabel: '查看品牌资源',
      cards: [
        { key: 'mark', title: '符号', body: 'Websoft9 符号，居中呈现。' },
        { key: 'wordmark', title: '字标', body: 'Websoft9 字标，印在胸前。' },
        { key: 'lockup', title: '组合标志', body: '符号与字标横向组合。' },
      ],
    },
    faq: {
      kicker: '购买须知',
      title: '选购前了解',
      items: [
        {
          question: '目前有哪些商品？',
          answer: 'Websoft9 标志 T 恤，提供三种图案、四种配色与 S–XXL 尺码。',
        },
        {
          question: '现在可以购买吗？',
          answer: '暂未开放。本页为设计预览，价格、支付与配送方式仍在确认中。',
        },
        {
          question: '支持团队或批量订购吗？',
          answer: '支持。告诉我们需要的图案、颜色和尺码，我们会与你联系。',
          linkLabel: '联系我们',
        },
        {
          question: '图案来自哪里？',
          answer: '图案来自公开的 Websoft9 品牌规范，不使用第三方应用标志。',
        },
      ],
    },
    cta: {
      kicker: '团队订购',
      title: '需要团队订购？',
      description: '告诉我们需要的图案、颜色和尺码，我们会尽快回复。',
      primaryLabel: '联系 Websoft9',
      secondaryLabel: '返回选购',
    },
  },
}
