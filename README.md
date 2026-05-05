<div align="center">

<img src="https://raw.githubusercontent.com/Devopstrio/.github/main/assets/Browser_logo.png" height="150" alt="Status Logo" />

<h1>Status Page as Code Platform</h1>

<p><strong>The Strategic Reliability & Communication Plane for Global Service Health and Incident Intelligence.</strong></p>

[![Standard: SRE-Excellence](https://img.shields.io/badge/Standard-SRE--Excellence-blue.svg?style=for-the-badge&labelColor=000000)]()
[![Status: Production--Ready](https://img.shields.io/badge/Status-Production--Ready-emerald.svg?style=for-the-badge&labelColor=000000)]()
[![Focus: Incident--Transparency](https://img.shields.io/badge/Focus-Incident--Transparency-orange.svg?style=for-the-badge&labelColor=000000)]()

<br/>

> **"Trust is built in drops and lost in buckets."** 
> **Status Page as Code (Status-Ops)** is an institutional-grade platform designed to provide a secure, measurable, and highly automated foundation for global service health communication. It orchestrates the entire lifecycle—from version-controlled service configurations to real-time incident tracking and immutable subscriber notifications.

</div>

---

## 🏛️ Executive Summary

Service outages are inevitable; communication failures are optional. Organizations often fail to maintain customer trust not because of the outage itself, but because of fragmented status reporting and manual incident updates that lag behind reality.

This platform provides the **Service Reliability Plane**. It implements a complete **Status Intelligence Framework**, enabling SRE and Platform Engineering teams to manage service health communication as a first-class citizen. By automating the aggregation of telemetry and the orchestration of incident lifecycles, we ensure that every stakeholder is informed with strategic precision and operational transparency.

---

## 📐 Architecture Storytelling: Principal Reference Models

### 1. Principal Architecture: Strategic Incident Communication Plane
This diagram illustrates the end-to-end flow from monitoring telemetry to global status page updates and subscriber notification orchestration.

```mermaid
graph LR
    %% Subgraph Definitions
    subgraph MonitoringZone["Observability & Telemetry Plane"]
        direction TB
        Metrics["Prometheus / Grafana"]
        LogAlerts["Elastic / Loki Alerts"]
        Checks["Synthetic Health Probes"]
    end

    subgraph ComputationPlane["Status Intelligence Hub"]
        direction TB
        API["FastAPI Status Gateway"]
        Aggregator["Health Aggregation Engine"]
        IncidentManager["Incident Lifecycle Engine"]
        Policy["Communication Policy Engine"]
    end

    subgraph DeliveryPlane["Global Communication Edge"]
        direction TB
        StatusPage["Public Status Portal (CDN)"]
        InternalPage["Private Internal Dashboard"]
        SLA["SLA Compliance Engine"]
    end

    subgraph NotificationHub["Multi-Channel Notification Hub"]
        direction TB
        Email["Email (SES/SendGrid)"]
        Slack["Slack / Microsoft Teams"]
        SMS["SMS (Twilio/SNS)"]
        Webhook["Downstream Webhooks"]
    end

    subgraph DevOps["Reliability-as-Code Orchestration"]
        direction TB
        GitOps["GitOps Config (Status-as-Code)"]
        TF["Terraform Hosting Infrastructure"]
        Audit["Immutable Forensic Logs"]
    end

    %% Flow Arrows
    MonitoringZone -->|1. Stream Telemetry| Aggregator
    Aggregator -->|2. Compute Status| API
    IncidentManager -->|3. Trigger Incident| API
    API -->|4. Apply Policy| Policy
    
    Policy -->|5. Update| StatusPage
    Policy -->|6. Notify| NotificationHub
    
    GitOps -->|7. Push Config| API
    TF -->|8. Provision Hosting| DeliveryPlane
    API -->|9. Verify| SLA
    API -->|10. Record| Audit

    %% Styling
    classDef monitor fill:#f5f5f5,stroke:#616161,stroke-width:2px;
    classDef intel fill:#ede7f6,stroke:#311b92,stroke-width:2px;
    classDef delivery fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px;
    classDef notify fill:#fce4ec,stroke:#880e4f,stroke-width:2px;
    classDef devops fill:#fffde7,stroke:#f57f17,stroke-width:2px;

    class MonitoringZone monitor;
    class ComputationPlane intel;
    class DeliveryPlane delivery;
    class NotificationHub notify;
    class DevOps devops;
```

### 2. The Status-as-Code Lifecycle: Git to CDN
The automated path for updating service configurations and incident templates.

```mermaid
graph LR
    Config["HCL/YAML Config"] --> Git["Git Repository"]
    Git --> CI["CI/CD Pipeline"]
    CI --> Artifact["Static Status Site"]
    Artifact --> CDN["Global Edge Distribution"]
```

### 3. Automated Health Aggregation Loop
How the platform computes service-level health from atomic component telemetry.

```mermaid
graph TD
    T1["Component A Health"] --> Engine["Aggregation Engine"]
    T2["Component B Health"] --> Engine
    T3["Component C Health"] --> Engine
    Engine --> Status["Global Service Status"]
    Status --> Update["Status Page API"]
```

### 4. Incident Lifecycle States: The Professional Path
Standardizing incident communication through industry-recognized phases.

```mermaid
graph LR
    Invest["Investigating"] --> Ident["Identified"]
    Ident --> Mon["Monitoring"]
    Mon --> Res["Resolved"]
    Res --> Post["Post-Mortem Published"]
```

### 5. Multi-Channel Notification Hub: Subscriber Flow
Ensuring the right message reaches the right person through their preferred channel.

```mermaid
graph LR
    Event["Incident Update"] --> Sub["Subscriber Registry"]
    Sub --> Filter["Preference Filter"]
    Filter --> Queue["Delivery Queue"]
    Queue -->|Push| Slack
    Queue -->|Send| Email
    Queue -->|Trigger| SMS
```

### 6. Status Page Component Hierarchy
Visualizing the parent-child relationships between global regions and local services.

```mermaid
graph TD
    Global["Global Platform"] --> US["Region: US-East"]
    Global --> EU["Region: EU-West"]
    US --> API["Auth API"]
    US --> DB["Primary Database"]
    EU --> API_EU["Auth API (EU)"]
```

### 7. Edge-Optimized Delivery Architecture
Ensuring status information is available even when the primary infrastructure is down.

```mermaid
graph LR
    Hub["Primary Management Plane"] -->|Sync| S3["Resilient Storage (S3)"]
    S3 -->|Distribute| CF["Global CDN (CloudFront)"]
    CF --> User((Public Stakeholder))
```

### 8. Identity-Aware Status Access: Visibility Tiers
Providing different levels of transparency based on user identity.

```mermaid
graph LR
    ID["User Identity"] --> Policy["Visibility Policy"]
    Policy -->|Public| PublicView["Service Availability"]
    Policy -->|Customer| CustomerView["Incidents & Details"]
    Policy -->|Internal| AdminView["Metric Overlays & Debug"]
```

### 9. Identity & RBAC for Incident Communications
Managing who has the authority to declare incidents and post status updates.

```mermaid
graph TD
    IAM["Identity Hub"] --> OnCall["On-Call Engineer"]
    IAM --> Comms["PR / Comms Team"]
    OnCall --> Update["Declare & Update Incidents"]
    Comms --> Review["Review & Publish Messaging"]
```

### 10. IaC Hosting Stack: Deploying the Foundation
Using Terraform to provision the highly available hosting infrastructure for status pages.

```mermaid
graph LR
    HCL["Infrastructure Code"] --> Plan["TF Plan"]
    Plan --> Apply["TF Apply"]
    Apply --> Stack["S3 + CloudFront + ACM Stack"]
```

### 11. Metadata Lake for Reliability Analytics
Storing historical incident and uptime data for long-term reliability engineering.

```mermaid
graph LR
    Stream["Status Events"] --> Lake["Reliability Data Lake"]
    Lake --> Trends["Uptime Trend Analysis"]
    Lake --> Frequency["Incident Frequency Analysis"]
```

---

## 🏛️ Core Platform Pillars

1.  **Service Status-as-Code**: Centralized hub for defining service hierarchies and component relationships via version-controlled configs.
2.  **Automated Impact Computation**: Intelligent engine that aggregates component health to compute overall service status.
3.  **Advanced Incident Lifecycle**: Structured management of incidents through Investigating, Identified, Monitoring, and Resolved phases.
4.  **Strategic Subscriber Notifications**: Policy-driven notification engine ensuring stakeholders are alerted via Email, Slack, or SMS.
5.  **Immutable Incident History**: Long-term, searchable record of every incident and status change for post-mortem analysis.
6.  **Real-time Monitoring Bridge**: Seamless ingestion of metrics and alerts from Prometheus/Grafana to automate status transitions.

---

## 🛠️ Technical Stack & Implementation

### Platform Engine & APIs
*   **Framework**: Python 3.11+ / FastAPI.
*   **Status Engine**: Strategic computation of service health through multi-component aggregation.
*   **Incident Engine**: Structured lifecycle management with automated timeline generation.
*   **Notification Engine**: Multi-channel delivery workers for Email, Slack, and SMS.
*   **State Management**: PostgreSQL (Metadata) and Redis (Status Cache).

### Frontend (Reliability Command Center)
*   **Framework**: React 18 / Vite.
*   **Theme**: Emerald / Slate (Modern SRE & Transparency aesthetic).
*   **Visualization**: Framer Motion for smooth status transitions and Recharts for uptime trends.

### Infrastructure & DevOps
*   **Runtime**: AWS EKS or Azure Kubernetes Service (AKS).
*   **IaC**: Modular Terraform for deploying the hosting stack and notification workers.

---

## 🏗️ IaC Mapping (Module Structure)

| Module | Purpose | Real Services |
| :--- | :--- | :--- |
| **`infrastructure/hosting`** | Resilient status page delivery | S3, CloudFront, Route53, ACM |
| **`infrastructure/api`** | Management plane and workers | EKS, PostgreSQL, Redis |
| **`infrastructure/notifications`** | Outbound alerting channels | SES, SNS, Twilio, Webhooks |
| **`infrastructure/monitoring`** | Telemetry ingestion bridge | Prometheus, Grafana, Alertmanager |

---

## 🚀 Deployment Guide

### Local Principal Environment
```bash
# Clone the status page platform
git clone https://github.com/devopstrio/status-page-as-code.git
cd status-page-as-code

# Configure environment
cp .env.example .env

# Launch the Reliability stack
make up

# Trigger status computation simulation
make update-status

# Simulate a major incident declaration
make create-incident
```

Access the Reliability Command Center at `http://localhost:3000`.

---

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

---
<div align="center">
  <p>© 2026 Devopstrio. All rights reserved.</p>
</div>
