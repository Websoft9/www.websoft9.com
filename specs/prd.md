# PRD

## Product Positioning

A single official website platform combining the knowledge base, product showcase, online commerce, and customer service.

## Core Requirements

1. Content management: maintain pages, articles, docs, and multilingual content in Contentful
2. Product showcase: category filtering, product details, and usage guides
3. Lead conversion: forms, subscriptions, inquiries, and multi-channel support
4. Customer portal: orders, billing, tickets, and app library (later iterations)
5. Partner portal: recruitment, enablement, and distribution (later iterations)

## Current State

- Architecture: Option B selected — Next.js frontend + Payload CMS in a single Cloudflare Worker (see `architecture.md`); legacy Gatsby + Contentful site remains online during migration
- Legacy site: static multilingual site (en-US / zh-CN) driven by Contentful
- Live sections: product/app catalog and details, solutions, services, resources/knowledge base, partners, pricing, contact/lead forms
- Contentful publishing supported by weekly backups
- AI-assisted development foundations: specs, tests, connectors, unified commands

## Next Scope

- Customer console: subscriptions, orders, payments, tickets
- Partner portal and deeper CRM/EspoCRM integration
