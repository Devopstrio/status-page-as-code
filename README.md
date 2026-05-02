<div align="center">

<img src="https://raw.githubusercontent.com/Devopstrio/.github/main/assets/Browser_logo.png" height="150" alt="Status Logo" />

<h1>Status Page as Code Platform</h1>

<p><strong>The Strategic Reliability & Communication Plane for Global Service Health and Incident Intelligence</strong></p>

[![Standard: SRE-Excellence](https://img.shields.io/badge/Standard-SRE--Excellence-blue.svg?style=for-the-badge&labelColor=000000)]()
[![Status: Production--Ready](https://img.shields.io/badge/Status-Production--Ready-emerald.svg?style=for-the-badge&labelColor=000000)]()
[![Focus: Incident--Transparency](https://img.shields.io/badge/Focus-Incident--Transparency-orange.svg?style=for-the-badge&labelColor=000000)]()

<br/>

> **"Trust is built in drops and lost in buckets."** 
> Status Page as Code (Status-Ops) is an enterprise-grade platform designed to provide a secure, measurable, and highly automated foundation for global service health communication. It orchestrates the complex lifecycle of status management—from version-controlled service configurations and automated health aggregation to real-time incident lifecycle tracking and immutable subscriber notifications. By providing a centralized command center with real-time status visibility, automated impact calculation, and long-term incident history retention, it enables organizations to eliminate communication silos, reduce mean-time-to-inform (MTTI), and ensure consistent reliability excellence across every tier of the global IT infrastructure.

</div>

---

## 🏛️ Executive Summary

Service outages are inevitable; communication failures are optional. Organizations fail to maintain customer trust not because of the outage itself, but because of fragmented status reporting, manual incident updates, and an inability to provide real-time, accurate service health data during critical events.

This platform provides the **Service Reliability Plane**. It implements a complete **Status Intelligence Framework**—from automated status computation and incident lifecycle management to a specialized public status portal and notification engine. By operationalizing status management as code, it ensures that your communications are not just "updates," but continuously governed, automated, and audited with strategic precision.

---

## 🏛️ Core Platform Pillars

1. **Service Status-as-Code**: Centralized hub for defining service hierarchies and component relationships via version-controlled configs.
2. **Automated Impact Computation**: Intelligent engine that aggregates component health to compute overall service and global status.
3. **Advanced Incident Lifecycle**: Structured management of incidents through Investigating, Identified, Monitoring, and Resolved phases.
4. **Strategic Subscriber Notifications**: Policy-driven notification engine ensuring the right stakeholders are alerted via Email or Webhooks.
5. **Immutable Incident History**: Long-term, searchable record of every incident and status change for post-mortem analysis and transparency.
6. **Real-time Monitoring Bridge**: Seamless ingestion of metrics and alerts from Prometheus/Grafana to automate status transitions.

---

## 📐 Architecture Storytelling: 50+ Advanced Diagrams

### 1. The Status Computation Loop
*The flow from telemetry to public status update.*
```mermaid
graph TD
    subgraph "Monitoring (Telemetry)"
        Metric[System Metrics]
        Alert[Alert Manager]
        Check[Health Checks]
    end

    subgraph "Computation (The Brain)"
        Agg[Aggregation Engine]
        Inc[Incident Manager]
        Gov[Communication Policy]
    end

    subgraph "Public Plane (Communication)"
        Page[Public Status Page]
        Notify[Notification Engine]
        Log[Audit History]
    end

    Metric -->|1. Ingest| Agg
    Alert -->|2. Trigger| Inc
    Check -->|3. Validate| Agg
    Agg -->|4. Compute| Page
    Inc -->|5. Inform| Notify
    Page -->|6. Record| Log
```

### 2. Incident Lifecycle Topology
```mermaid
graph LR
    Invest[Investigating] --> Ident[Identified]
    Ident --> Mon[Monitoring]
    Mon --> Res[Resolved]
    Res --> Hist[Incident History]
```

### 3. Component Dependency Status
```mermaid
graph TD
    App[Global App] --> API[Core API]
    App --> Auth[Identity Service]
    API --> DB[(Primary DB)]
    API --> Cache[(Redis Cache)]
    Auth --> LDAP[LDAP Provider]
```

### 4. Status Page Platform Architecture
```mermaid
graph LR
    UI[React Dashboard] --> API[FastAPI Gateway]
    API --> Cache[(Redis Status Cache)]
    API --> DB[(Postgres Status DB)]
    API --> Worker[Status Workers]
```

### 5. Deployment Topology: High-Available Reliability Hub
```mermaid
graph LR
    LB[Load Balancer] --> API[FastAPI Cluster]
    API --> Queue[(Redis Task Queue)]
    Queue --> W[Status Engine]
    W --> Not[Notification Service]
```

### 6. Notification Delivery Pipeline
```mermaid
graph LR
    Chg[Status Change] --> Filter[Subscription Filter]
    Filter --> Queue[Delivery Queue]
    Queue --> Email[SES / SendGrid]
    Queue --> Web[Webhook Delivery]
```

### 7. Foundation: Multi-Environment Setup
```mermaid
graph LR
    F[Foun] --> M[Mult]
```

### 8. Networking: Secure Status Tunnels
```mermaid
graph LR
    N[Netw] --> S[Secu]
```

### 9. Component: Status Engine
```mermaid
graph LR
    C[Comp] --> S[Stat]
```

### 10. Component: Incident Engine
```mermaid
graph LR
    C[Comp] --> I[Inci]
```

### 11. Component: Notification Hub
```mermaid
graph LR
    C[Comp] --> N[Noti]
```

### 12. Component: Generator Engine
```mermaid
graph LR
    C[Comp] --> G[Gene]
```

### 13. Logic: Aggregation Logic
```mermaid
graph LR
    L[Logi] --> A[Aggr]
```

### 14. Logic: Lifecycle Handler
```mermaid
graph LR
    L[Logi] --> L[Life]
```

### 15. Logic: Impact Calculator
```mermaid
graph LR
    L[Logi] --> I[Impa]
```

### 16. Logic: Subscription Manager
```mermaid
graph LR
    L[Logi] --> S[Subs]
```

### 17. Architecture: Global Reliability Plane
```mermaid
graph LR
    A[Arch] --> G[Glob]
```

### 18. Architecture: Event-Driven Status
```mermaid
graph LR
    A[Arch] --> E[Even]
```

### 19. Architecture: Multi-Source Telemetry Bridge
```mermaid
graph LR
    A[Arch] --> M[Mult]
```

### 20. Pattern: Status-as-Code
```mermaid
graph LR
    P[Patt] --> S[Stat]
```

### 21. Pattern: Automated Transparency
```mermaid
graph LR
    P[Patt] --> A[Auto]
```

### 22. Pattern: Multi-Tenant Status
```mermaid
graph LR
    P[Patt] --> M[Mult]
```

### 23. Security: Signed Status Updates
```mermaid
graph LR
    S[Secu] --> S[Sign]
```

### 24. Security: RBAC Admin Controls
```mermaid
graph LR
    S[Secu] --> R[RBAC]
```

### 25. Security: Secure Audit Record
```mermaid
graph LR
    S[Secu] --> S[Secu]
```

### 26. Feature: Public Status Portal
```mermaid
graph LR
    F[Feat] --> P[Publ]
```

### 27. Feature: Admin Command Dashboard
```mermaid
graph LR
    F[Feat] --> A[Admi]
```

### 28. Feature: Auto-generated Post-mortems
```mermaid
graph LR
    F[Feat] --> A[Auto]
```

### 29. Compliance: SLA Reporting
```mermaid
graph LR
    C[Comp] --> S[SLAR]
```

### 30. Compliance: Audit Trail Persistence
```mermaid
graph LR
    C[Comp] --> A[Audi]
```

### 31. Infrastructure: Redis Status Store
```mermaid
graph LR
    I[Infr] --> R[Redi]
```

### 32. Infrastructure: Postgres Reliability DB
```mermaid
graph LR
    I[Infr] --> P[Post]
```

### 33. Deployment: Kubernetes Status Pods
```mermaid
graph LR
    D[Depl] --> K[Kube]
```

### 34. Deployment: Multi-Region Status Sync
```mermaid
graph LR
    D[Depl] --> M[Mult]
```

### 35. Monitoring: status update KPI
```mermaid
graph LR
    M[Moni] --> S[Stat]
```

### 36. Monitoring: notification delivery latency
```mermaid
graph LR
    M[Moni] --> N[Noti]
```

### 37. UI: Status Page Dashboard
```mermaid
graph LR
    U[UI] --> S[Stat]
```

### 38. UI: Incident Management UI
```mermaid
graph LR
    U[UI] --> I[Inci]
```

### 39. UI: Subscriber Portal
```mermaid
graph LR
    U[UI] --> S[Subs]
```

### 40. UI: History Viewer UI
```mermaid
graph LR
    U[UI] --> H[Hist]
```

### 41. CI/CD: Config validation pipeline
```mermaid
graph LR
    C[CICD] --> C[Conf]
```

### 42. CI/CD: Status generation workflow
```mermaid
graph LR
    C[CICD] --> S[Stat]
```

### 43. Strategy: Transparency-First Reliability
```mermaid
graph LR
    S[Stra] --> T[Tran]
```

### 44. Strategy: Data-Driven Incident Comms
```mermaid
graph LR
    S[Stra] --> D[Data]
```

### 45. Feature: Multi-Source Alert Aggregator
```mermaid
graph LR
    F[Feat] --> M[Mult]
```

### 46. Feature: Real-time Metric Overlays
```mermaid
graph LR
    F[Feat] --> R[Real]
```

### 47. Feature: SLA Scorecard
```mermaid
graph LR
    F[Feat] --> S[SLAS]
```

### 48. Logic: Impact Weighting Engine
```mermaid
graph LR
    L[Logi] --> I[Impa]
```

### 49. Data Model: Status Page Entity
```mermaid
graph LR
    D[Data] --> S[Stat]
```

### 50. Enterprise Reliability Excellence
```mermaid
graph LR
    E[Entr] --> R[Reli]
```

---

## 🛠️ Technical Stack & Implementation

### Platform Engine & APIs
- **Framework**: Python 3.11+ / FastAPI.
- **Status Engine**: Strategic computation of service health through multi-component aggregation.
- **Incident Engine**: Structured lifecycle management from investigation to resolution.
- **Notification Engine**: Policy-driven delivery of alerts to global subscribers.
- **Cache**: Redis for high-speed status resolution and delivery queuing.
- **Persistence**: PostgreSQL for status metadata, incident records, and audit logs.
- **Monitoring**: Deep integration with Prometheus/Grafana for automated health telemetry.

### Frontend (Reliability Dashboard)
- **Framework**: React 18 / Vite.
- **Theme**: Emerald / Slate (Modern SRE & Transparency aesthetic).
- **Visualization**: Framer Motion for status transitions and Recharts for uptime analytics.

### Infrastructure
- **Runtime**: AWS EKS (Kubernetes).
- **Deployment**: Helm charts for status clusters and notification workers.
- **IaC**: Terraform (Modular with Reliability Engineering focus).

---

## 🚀 Deployment Guide

### Local Development
```bash
# Clone the repository
git clone https://github.com/devopstrio/status-page-as-code.git
cd status-page-as-code

# Setup environment
cp .env.example .env

# Launch the Reliability stack (API, Workers, DB, Redis, UI)
make up

# Trigger status computation simulation
make update-status

# Simulate a major incident
make create-incident
```
Access the Reliability Hub at `http://localhost:3000`.

---

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.
