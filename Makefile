.PHONY: help build up down test lint migrate update-status create-incident notify-subscribers

help:
	@echo "Status Page as Code Platform - Management Commands"
	@echo "--------------------------------------------------"
	@echo "build              : Build all service containers"
	@echo "up                 : Start all services in the background"
	@echo "down               : Stop all services"
	@echo "test               : Run all tests (Unit + Integration)"
	@echo "lint               : Run linting checks"
	@echo "migrate            : Run database migrations"
	@echo "update-status      : Manually trigger status computation engine"
	@echo "create-incident    : Simulate incident creation from monitoring"
	@echo "notify-subscribers : Run notification engine for pending alerts"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

test:
	pytest tests/unit tests/integration
	npm test --prefix apps/web

lint:
	flake8 apps/api apps/worker core
	npm run lint --prefix apps/web

migrate:
	docker-compose exec api alembic upgrade head

update-status:
	docker-compose exec api python scripts/update/run.py

create-incident:
	docker-compose exec api python scripts/update/incident.py

notify-subscribers:
	docker-compose exec api python scripts/notify/run.py
