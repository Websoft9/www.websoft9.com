# About

This repository is the core of Websoft9 official website. 

* [Administrator](docs/administrator.md)
* [Development Guide](docs/developer.md)
* [Architecture](docs/architecture.md)

## Content Modeling Principles

All website data is divided into four layers:

| Layer | Responsibility | Storage |
| --- | --- | --- |
| Domain data | Products, services, classifications, licenses, industries, etc. | Payload Collections |
| Content data | Articles, solutions, customer stories, people, etc. | Payload Collections |
| Composition | Pages, content blocks, menus, marketing buttons, etc. | Payload Collections |
| Presentation | Components, layouts, styles, interactions, shared UI translations | Frontend code and translation files |

Modeling rules:

- **Domain data** defines reusable business entities and shared classification. It must not contain page-specific or presentation-specific data.
- **Content data** holds editorial content and references domain entities instead of duplicating them.
- **Composition** assembles pages and blocks from domain and content references. It owns page structure, menus and marketing copy, but never component styles, rendered HTML or computed lists.
- **Presentation** stays in frontend code and application dictionaries. UI labels, validation messages, pagination and component behavior are not persisted in Payload.
