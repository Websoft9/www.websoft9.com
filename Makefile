SHELL := /bin/bash
.DEFAULT_GOAL := help

YARN ?= yarn
NAME ?=
FORCE ?= 0

.PHONY: help install develop build serve clean test connector connectors lint \
	cms-install cms-env cms-dev cms-build cms-start cms-preview cms-lint \
	cms-types cms-migrate cms-migrate-create contentful-export skills skills-install clear-opencode blocks

CMS_ENV := set -a && . $(CURDIR)/.secrets/.env.cms && set +a
CMS_REQUIRED := @test -f .secrets/.env.cms || (echo "Missing .secrets/.env.cms; run: make connector NAME=cms"; exit 1)
FIND_FREE_PORT = node -e 'const net=require("net");(async()=>{for(let p=$(1);p<=9999;p++){const ok=await new Promise(r=>{const s=net.createServer();s.once("error",()=>r(false));s.listen(p,"0.0.0.0",()=>s.close(()=>r(true)));});if(ok){process.stdout.write(String(p));return}}process.exit(1)})()'

##@ Help
help: ## Show available commands
	@echo "Usage: make <command> [VAR=value]"
	@echo ""
	@awk 'BEGIN {FS = ":.*?## "} \
		/^##@/ { printf "\n\033[1m%s\033[0m\n", substr($$0, 5); next } \
		/^[a-zA-Z0-9_-]+:.*?## / { printf "  \033[36m%-14s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)
	@echo ""

##@ Development
install: ## Install frontend dependencies (source/)
	cd source && $(YARN) install

develop: ## Start local development server
	cd source && $(YARN) develop

build: ## Build production site
	cd source && $(YARN) build

serve: ## Preview production build
	cd source && $(YARN) serve

##@ CMS (local development)
cms-install: ## Install CMS dependencies (cms/)
	cd cms && npm install

cms-env: ## Sync .secrets/.env.cms to cms/.dev.vars for local Wrangler
	$(CMS_REQUIRED)
	cp .secrets/.env.cms cms/.dev.vars

cms-dev: ## Start CMS dev server with local D1/R2 (port 9001+, public)
	$(CMS_REQUIRED)
	cp .secrets/.env.cms cms/.dev.vars
	cd cms && $(CMS_ENV) && PORT=$$($(call FIND_FREE_PORT,9001)) && \
		echo "Starting CMS dev server on http://0.0.0.0:$$PORT" && \
		npm run dev -- -p "$$PORT" -H 0.0.0.0

cms-build: ## Build Payload CMS locally
	$(CMS_REQUIRED)
	cp .secrets/.env.cms cms/.dev.vars
	cd cms && $(CMS_ENV) && npm run build

cms-start: ## Serve production build on first free port from 9001 (run cms-build first)
	$(CMS_REQUIRED)
	cp .secrets/.env.cms cms/.dev.vars
	cd cms && $(CMS_ENV) && PORT=$$($(call FIND_FREE_PORT,9001)) && \
		echo "Starting CMS server on http://0.0.0.0:$$PORT" && \
		npm run start -- -p "$$PORT" -H 0.0.0.0

cms-preview: ## Build and preview the Worker locally
	$(CMS_REQUIRED)
	cp .secrets/.env.cms cms/.dev.vars
	cd cms && $(CMS_ENV) && npm run preview

cms-lint: ## Lint CMS code
	cd cms && npm run lint

cms-types: ## Generate Payload and Cloudflare TypeScript types
	$(CMS_REQUIRED)
	cp .secrets/.env.cms cms/.dev.vars
	cd cms && $(CMS_ENV) && npm run generate:types

cms-migrate: ## Apply migrations to local D1
	$(CMS_REQUIRED)
	cp .secrets/.env.cms cms/.dev.vars
	cd cms && $(CMS_ENV) && npm run migrate

cms-migrate-create: ## Create a new migration from schema changes
	$(CMS_REQUIRED)
	cp .secrets/.env.cms cms/.dev.vars
	cd cms && $(CMS_ENV) && npm run migrate:create

contentful-export: ## Export Contentful models (config/) and data (data/.worker)
	@test -f .secrets/.env.contentful || (echo "Missing .secrets/.env.contentful; run: make connector NAME=contentful"; exit 1)
	node scripts/export-contentful.mjs

##@ AI Skills
skills: ## List recommended AI skills and installation status
	node scripts/skills.mjs list

skills-install: ## Install recommended AI skill(s): make skills-install NAME=<skill|profile|all>
	@test -n "$(NAME)" || (echo "Usage: make skills-install NAME=<skill|profile|all> [FORCE=1]"; exit 1)
	node scripts/skills.mjs install $(NAME) $(if $(filter 1,$(FORCE)),--force)

##@ Quality
test: ## Run checks in tests/
	bash tests/smoke.sh

blocks: ## Generate shared component usage inventory
	node scripts/component-usage.mjs --write
	@echo "  docs/component-usage.md"

lint: ## Run ESLint checks
	cd source && $(YARN) eslint "src/**/*.{js,jsx}"

##@ Connectors
connectors: ## List available external app connectors
	@for f in config/connectors/*.env; do \
		[ -e "$$f" ] || continue; \
		name=$$(basename "$$f" .env); \
		if [ -f ".secrets/.env.$$name" ]; then state="created (.secrets/.env.$$name)"; else state="not created"; fi; \
		printf "  %-12s %s\n" "$$name" "$$state"; \
	done

connector: ## Create connector env file(s): make connector NAME=contentful|all
	@set -e; \
	list_connectors() { \
		for f in config/connectors/*.env; do \
			[ -e "$$f" ] || continue; \
			basename "$$f" .env; \
		done; \
	}; \
	create_one() { \
		name="$$1"; \
		template="config/connectors/$$name.env"; \
		target=".secrets/.env.$$name"; \
		if [ ! -f "$$template" ]; then \
			echo "Unknown connector: $$name"; \
			echo "Available connectors:"; \
			list_connectors | sed 's/^/  /'; \
			exit 1; \
		fi; \
		mkdir -p .secrets; \
		if [ -f "$$target" ] && [ "$(FORCE)" != "1" ]; then \
			echo "Already exists: $$target (use FORCE=1 to overwrite)"; \
			return 0; \
		fi; \
		cp "$$template" "$$target"; \
		echo "Created $$target"; \
	}; \
	if [ -z "$(NAME)" ]; then \
		echo "Usage: make connector NAME=<connector|all>"; \
		echo "Available connectors:"; \
		list_connectors | sed 's/^/  /'; \
		exit 1; \
	fi; \
	if [ "$(NAME)" = "all" ]; then \
		for f in config/connectors/*.env; do \
			[ -e "$$f" ] || continue; \
			create_one "$$(basename "$$f" .env)"; \
		done; \
	else \
		create_one "$(NAME)"; \
	fi; \
	echo "Fill in the environment variables. These files are ignored by .gitignore; do not commit them."

##@ Cleanup
clear-opencode: ## List OpenCode sessions in this workspace and delete all after confirmation
	@command -v opencode >/dev/null || (echo "opencode CLI not found"; exit 1)
	node scripts/clear-opencode.mjs

clean: ## Remove Gatsby cache and build output
	cd source && $(YARN) clean
	rm -rf source/.cache source/public
