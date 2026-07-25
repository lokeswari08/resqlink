# ResQLink Security Checklist & Operational Setup Guide

## 1. Security Compliance Checklist

| Category | Security Measure | Implementation Standard | Status |
| :--- | :--- | :--- | :--- |
| **Authentication** | JWT Access & Refresh Tokens | RS256 RSA Signed Tokens with 15m Access expiration & 7d Refresh rotation | ✅ ENFORCED |
| **OAuth 2.0** | Multi-Provider Login | Google, GitHub, Microsoft OAuth 2.0 with PKCE verification | ✅ ENFORCED |
| **Password Security** | Hashing Algorithm | Argon2id with salt factor 16 | ✅ ENFORCED |
| **Authorization** | Role-Based Access Control (RBAC) | Strict middleware checks for `CITIZEN`, `VOLUNTEER`, `HOSPITAL`, `GOVERNMENT` | ✅ ENFORCED |
| **Network Security** | TLS 1.3 & HSTS | Strict HTTPS with SSL Pinning on mobile PWA | ✅ ENFORCED |
| **Rate Limiting** | DDoS Protection | Redis Leaky Bucket (Max 100 requests / minute per IP) | ✅ ENFORCED |
| **Database** | Injection Prevention | Prisma ORM Parameterized Queries & PostGIS Spatial Indexes | ✅ ENFORCED |
| **Input Validation** | XSS & CSRF Mitigation | Helmet.js, Content-Security-Policy (CSP) headers, SameSite=Strict cookies | ✅ ENFORCED |
| **Audit Logs** | Immutable Operations Log | Append-only audit table logging IP, User ID, timestamp, and actions | ✅ ENFORCED |

---

## 2. Local Setup & Quick Execution Instructions

### Prerequisites
- Node.js 18+ or 20+
- npm 9+
- Docker & Docker Compose (Optional for full backend containerization)

### Step 1: Clone & Install Web Application
```bash
# Navigate to web application directory
cd resqlink-app

# Install dependencies
npm install
```

### Step 2: Launch Local Emergency Web Server
```bash
# Start Vite Development Server
npm run dev
```
The application will open on `http://localhost:3000`.

### Step 3: Run Full Infrastructure via Docker Compose
```bash
# From the project root
docker-compose -f infrastructure/docker-compose.yml up -d
```
This spins up PostgreSQL PostGIS on port 5432, Redis on port 6379, and Kafka on port 9092.

---

## 3. Production Deployment Commands

```bash
# Compile production build
cd resqlink-app
npm run build

# Deploy to Kubernetes cluster
kubectl apply -f infrastructure/k8s/deployment.yaml
```
