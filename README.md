# ResQLink – Smart Disaster Response & Emergency Management System

**ResQLink** is a production-grade, life-critical web application built for disaster response organizations, citizens, hospitals, volunteers, NGOs, and government emergency management agencies.

---

## 🌟 Key Product Features

- **Emergency-First UX Design**: Light Theme with pure white background, high-contrast emergency red (`#DC2626`) & safety blue (`#2563EB`), color-blind friendly indicators, large touch targets, minimal clicks, and WCAG compliance.
- **Persistent 1-Tap SOS Overlay**: Always visible across all screens, featuring auto-GPS lock, silent distress mode, attached emergency medical profile, and 5-second countdown abort trigger.
- **6 Role-Based Operations Dashboards**:
  1. **Landing Overview**: Active disaster feed, live rescue count, toll-free helpline numbers, quick navigation.
  2. **Citizen Dashboard**: Track assigned rescue boat/vehicle with ETA, find nearby open shelters and hospitals, report missing persons, offline medical QR card, family safe check-in.
  3. **Volunteer Dashboard**: Accept emergency dispatches, live turn-by-turn GIS navigation vector to victim, toggle duty availability, rescue gear checklist.
  4. **Hospital Dashboard**: Emergency bed and ICU capacity management, blood bank inventory level matrix, incoming ambulance tracking, triage queue.
  5. **Government Admin Dashboard**: Live GIS incident heatmap, cell broadcast alert creator, AI early warning flood predictor, inter-agency report exporter.
  6. **NGO Relief Dashboard**: Ration & water supply inventory, shelter center allocation, volunteer dispatch, donation tracking.
- **AI Features Engine**:
  - Image Damage & Structural Collapse Classifier.
  - Priority Level Predictor (P1 Critical to P4 Minor).
  - Flood River Surge Early Warning Model.
  - Duplicate Incident Alert Detector & Safe Evacuation Route Finder.
- **Real-Time GIS Mapping**: Leaflet-powered interactive maps displaying live incident markers, hazard radiuses, safe evacuation polylines, shelters, hospitals, and volunteer units.

---

## 📁 Repository Structure

```
resqlink/
├── resqlink-app/                # React + TypeScript + Vite + Tailwind Web Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── ai/              # AI Damage Classifier & Predictor
│   │   │   ├── common/          # Navbar, Persistent SOS, Toast
│   │   │   └── map/             # Leaflet GIS Map Canvas
│   │   ├── context/             # App Context & Socket Simulation Engine
│   │   ├── pages/               # 6 Role Dashboards & Emergency Chat
│   │   ├── types/               # Complete TypeScript Interfaces
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── docs/                        # Backend Architecture & System Specs
│   ├── backend-schema.prisma    # PostgreSQL + PostGIS Prisma Database Schema
│   ├── openapi.yaml             # OpenAPI 3.0 REST API Specification
│   └── system-design.md         # Microservices Mermaid Diagrams & ERD
├── infrastructure/              # Deployment Infrastructure Manifests
│   ├── k8s/                     # Kubernetes Deployment, Service & HPA Manifests
│   ├── Dockerfile               # Production Multi-Stage Container Build
│   ├── docker-compose.yml       # PostgreSQL, Redis, Kafka Infrastructure
│   ├── nginx.conf               # SPA Cache & Security Headers Config
│   └── ci-cd.yml                # GitHub Actions Production Pipeline
├── SECURITY_AND_SETUP.md        # Security Checklist & Execution Manual
└── README.md                    # Project Documentation
```

---

## 🚀 Quick Execution Guide

```bash
# Navigate to web application directory
cd resqlink-app

# Install dependencies
npm install

# Start Vite live server
npm run dev
```

Visit `http://localhost:3000` to access ResQLink.
