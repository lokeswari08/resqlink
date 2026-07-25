# ResQLink – System Architecture & Microservices Design

This document details the high-availability, life-critical system architecture for **ResQLink**.

---

## 1. Microservices Architecture Diagram

```mermaid
flowchart TB
    subgraph Clients["Clients & Edge Tier"]
        CitizenPWA["Citizen Mobile PWA"]
        VolApp["Volunteer Mobile App"]
        GovConsole["Government Operations Console"]
        HospTerminal["Hospital Emergency Terminal"]
    end

    subgraph Edge["Gateway & Security"]
        CDN["Cloudflare CDN & DDoS Shield"]
        APIGateway["Kong API Gateway / NGINX Ingress"]
        AuthService["Auth & RBAC Service (JWT / OAuth)"]
    end

    subgraph Microservices["Core Microservices Cluster"]
        SOSService["SOS Dispatch & Triage Service"]
        MapGISService["GIS & Routing Map Service"]
        HospitalService["Hospital Bed & ICU Service"]
        ShelterService["Shelter & NGO Service"]
        VolunteerService["Volunteer Telemetry Service"]
        ChatService["Real-Time WebSocket Chat Service"]
        AIService["AI Vision & Early Warning Predictor"]
        NotificationService["Notification & Cell Broadcast Engine"]
    end

    subgraph EventData["Data & Event Infrastructure"]
        Kafka["Apache Kafka Event Bus"]
        Redis["Redis Cache & Socket Session Cluster"]
        Postgres["PostgreSQL + PostGIS (Spatial Database)"]
        MongoDB["MongoDB (Incident Logs & Documents)"]
        S3["S3 Object Storage (Disaster Media)"]
    end

    Clients --> CDN
    CDN --> APIGateway
    APIGateway --> AuthService
    APIGateway --> SOSService
    APIGateway --> MapGISService
    APIGateway --> HospitalService
    APIGateway --> ShelterService
    APIGateway --> VolunteerService
    APIGateway --> ChatService

    SOSService --> Kafka
    VolunteerService --> Redis
    MapGISService --> Postgres
    AIService --> S3
    NotificationService --> Kafka
    SOSService --> Postgres
```

---

## 2. Database Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    USER ||--o{ SOS_REQUEST : "triggers"
    USER ||--o| VOLUNTEER : "has profile"
    USER ||--o{ CHAT_MESSAGE : "sends"
    VOLUNTEER ||--o{ SOS_REQUEST : "rescues"
    SHELTER ||--o{ USER : "accommodates"
    HOSPITAL ||--o{ SOS_REQUEST : "receives medical cases"

    USER {
        uuid id PK
        string email
        string phone
        string role
        string bloodGroup
    }

    SOS_REQUEST {
        uuid id PK
        uuid citizenId FK
        string disasterType
        string priority
        float latitude
        float longitude
        string status
    }

    HOSPITAL {
        uuid id PK
        string name
        int totalBeds
        int availableBeds
        int icuAvailable
        json bloodInventory
    }

    SHELTER {
        uuid id PK
        string name
        int capacityTotal
        int capacityOccupied
    }
```

---

## 3. Real-Time WebSocket Event Protocol Architecture

1. **SOS Dispatch Event**:
   - `Event`: `sos:broadcast`
   - `Payload`: `{ id, citizenName, location: { lat, lng }, priority: "P1_CRITICAL", trapped: 4 }`
   - `Channels`: Pushed to all active `volunteers` within a 10km spatial radius and `government_admin` room.

2. **Telemetry Movement Event**:
   - `Event`: `volunteer:location_update`
   - `Payload`: `{ volunteerId, lat, lng, heading, speed }`
   - `Frequency`: 2-second interval push to Redis Pub/Sub, updating live vector on Citizen's map.

---

## 4. Fault Tolerance & Security Compliance

- **High Availability**: Multi-region Kubernetes deployment with 99.999% SLA.
- **Offline PWA Resilience**: Service Worker caches relief shelters and offline emergency medical QR card locally in IndexedDB.
- **Cell Broadcast & SMS Fallback**: If internet connectivity drops, SOS requests fallback to SMS-gateway endpoint (`1078`).
