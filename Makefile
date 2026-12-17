SHELL := /bin/bash
.DEFAULT_GOAL := help

YARN ?= yarn
NAME ?=
FORCE ?= 0

.PHONY: help install develop build serve clean test connector connectors lint \
	cms-install cms-env cms-dev cms-build cms-start cms-stop cms-preview cms-lint \
	cms-types cms-migrate cms-migrate-create

CMS_ENV := set -a && . $(CURDIR)/.secrets/.env.cms && set +a
CMS_REQUIRED := @test -f .secrets/.env.cms || (echo "Missing .secrets/.env.cms; run: make connector NAME=cms"; exit 1)

##@ Help
help: ## Show available commands
	@echo "Usage: make <command> [VAR=value]"
	@echo ""
	@awk 'BEGIN {FS = ":.*?## "} \
		/^##@/ { printf "\n\033[1m%s\033[0m\n", substr($$0, 5); next } \
		/^[a-zA-Z0-9_-]+:.*?## / { printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)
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

cms-dev: ## Start Payload CMS locally with Wrangler local D1/R2
	$(CMS_REQUIRED)
	cp .secrets/.env.cms cms/.dev.vars
	cd cms && $(CMS_ENV) && npm run dev

cms-build: ## Build Payload CMS locally
	$(CMS_REQUIRED)
	cp .secrets/.env.cms cms/.dev.vars
	cd cms && $(CMS_ENV) && npm run build

cms-start: ## Start local Next.js server after build (port 9001+)
	$(CMS_REQUIRED)
	@bash scripts/cms-start.sh

cms-stop: ## Stop local CMS server started by cms-start
	@bash scripts/cms-stop.sh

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

##@ Quality
test: ## Run checks in tests/
	bash tests/smoke.sh

lint: ## Run ESLint checks
	cd source && $(YARN) eslint "src/**/*.{js,jsx}"

##@ Connectors
connectors: ## List available external app connectors
	@for f in .secrets/*.env.example; do \
		name=$$(basename "$$f" .env.example); \
		if [ -f ".secrets/.env.$$name" ]; then state="created (.secrets/.env.$$name)"; else state="not created"; fi; \
		printf "  %-12s %s\n" "$$name" "$$state"; \
	done

connector: ## Create connector env file: make connector NAME=contentful
	@if [ -z "$(NAME)" ]; then \
		echo "Usage: make connector NAME=<connector>"; \
		echo "Available connectors:"; \
		for f in .secrets/*.env.example; do \
			printf "  %s\n" "$$(basename "$$f" .env.example)"; \
		done; \
		exit 1; \
	fi
	@template=".secrets/$(NAME).env.example"; \
	target=".secrets/.env.$(NAME)"; \
	if [ ! -f "$$template" ]; then \
		echo "Unknown connector: $(NAME)"; \
		echo "Available connectors:"; \
		for f in .secrets/*.env.example; do \
			printf "  %s\n" "$$(basename "$$f" .env.example)"; \
		done; \
		exit 1; \
	fi; \
	if [ -f "$$target" ] && [ "$(FORCE)" != "1" ]; then \
		echo "Already exists: $$target (use FORCE=1 to overwrite)"; \
		exit 0; \
	fi; \
	cp "$$template" "$$target"; \
	echo "Created $$target"; \
	echo "Fill in the environment variables. This file is ignored by .gitignore; do not commit it."

##@ Cleanup
clean: ## Remove Gatsby cache and build output
	cd source && $(YARN) clean
	rm -rf source/.cache source/public
