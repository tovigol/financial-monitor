

# 🚀 Financial Monitor

A real-time financial transaction monitoring platform built with **React**, **ASP.NET Core 9**, **SignalR**, and **Redis**.

The system provides live transaction tracking, analytics dashboards, filtering capabilities, and real-time updates for incoming financial events.

---

## 🎯 Project Goals

This project demonstrates:

* Full-Stack development
* Real-time communication using SignalR
* Distributed state management with Redis
* Clean Architecture principles
* Dependency Injection
* Validation and error handling
* Unit testing
* Docker containerization
* Kubernetes-ready deployment

---

## 📸 Screenshots

### Dashboard

<img width="100%" alt="Dashboard" src="./docs/dashboard.png">

### Create Transaction

<img width="100%" alt="Create Transaction" src="./docs/add-transaction.png">

> Create a `docs` folder and place screenshots there.

---

## 🏗️ Architecture

```text
                 +------------------+
                 |  React Frontend  |
                 +--------+---------+
                          |
                          | HTTP / SignalR
                          |
                 +--------v---------+
                 | ASP.NET Core API |
                 +--------+---------+
                          |
          +---------------+---------------+
          |                               |
          v                               v
   SignalR Hub                    Redis Storage
          |                               |
          +---------------+---------------+
                          |
                    Live Updates
```

---

## ✨ Features

### Real-Time Updates

* SignalR WebSocket communication
* Live dashboard refresh
* Instant transaction broadcasting

### Transaction Processing

* Create new transactions
* Status management
* Real-time event streaming

### Monitoring Dashboard

* KPI cards
* Success rate tracking
* Transaction volume metrics
* Status distribution

### Search & Filtering

* Search by Transaction ID
* Filter by Currency
* Filter by Status

### Validation & Reliability

* FluentValidation
* Global Error Handling Middleware
* Structured API responses

### Infrastructure

* Redis shared storage
* Dockerized services
* Kubernetes-ready manifests

---

# 🛠️ Technology Stack

| Layer         | Technology                     |
| ------------- | ------------------------------ |
| Frontend      | React + TypeScript + Vite      |
| Backend       | ASP.NET Core 9                 |
| Realtime      | SignalR                        |
| Storage       | Redis                          |
| Validation    | FluentValidation               |
| Testing       | xUnit + Moq + FluentAssertions |
| Containers    | Docker                         |
| Orchestration | Kubernetes                     |

---

# 📁 Project Structure

```text
financial-monitor
│
├── backend
│   └── FinancialMonitor.Api
│
├── frontend
│   └── financial-monitor-ui
│
├── FinancialMonitor.Tests
│
├── kubernetes
│   ├── api-deployment.yaml
│   ├── api-service.yaml
│   ├── redis-deployment.yaml
│   └── redis-service.yaml
│
├── docker-compose.yml
│
└── README.md
```

---

# ⚙️ Configuration

### Backend

`appsettings.json`

```json
{
  "RedisConnection": "localhost:6379"
}
```

### Frontend

`.env`

```env
VITE_API_BASE_URL=http://localhost:5183/api
```

---

# 🚀 Running Locally

## Backend

```bash
cd backend/FinancialMonitor.Api

dotnet restore

dotnet run
```

Backend URL:

```text
http://localhost:5183
```

---

## Frontend

```bash
cd frontend/financial-monitor-ui

npm install

npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

# 🐳 Docker

Build images:

```bash
docker compose build
```

Run services:

```bash
docker compose up -d
```

Stop services:

```bash
docker compose down
```

---

## Services

| Service  | Port |
| -------- | ---- |
| Frontend | 3000 |
| Backend  | 5183 |
| Redis    | 6379 |

---

# ☸️ Kubernetes

The project includes Kubernetes manifests for deployment.

### Deploy

```bash
kubectl apply -f kubernetes/
```

### Verify

```bash
kubectl get pods
```

Expected:

```text
api-xxxxx      Running
api-yyyyy      Running
redis-xxxxx    Running
```

### Scale API

```bash
kubectl scale deployment financialmonitor-api --replicas=2
```

---

# 🔄 Real-Time Event Flow

```text
User
 │
 ▼
Create Transaction
 │
 ▼
ASP.NET Core API
 │
 ▼
Validation
 │
 ▼
Redis Storage
 │
 ▼
SignalR Broadcast
 │
 ▼
Connected Clients
 │
 ▼
Dashboard Update
```

---

# 📊 Dashboard Metrics

The system calculates:

* Total Transactions
* Completed Transactions
* Failed Transactions
* Pending Transactions
* Success Rate
* Transaction Volume

---

# 🧪 Testing

Run tests:

```bash
dotnet test
```

Included test suites:

* TransactionServiceTests
* TransactionValidatorTests
* TransactionStoreTests

---

# 🔐 Error Handling

Global middleware handles:

* Validation Errors
* Business Logic Errors
* Unexpected Exceptions

Example:

```json
{
  "status": 400,
  "message": "Validation failed"
}
```

---

# 📈 Scalability Notes

The application is designed with horizontal scaling in mind.

Current implementation:

* Shared Redis storage
* Multiple API replicas support
* Kubernetes deployment manifests

Production improvements:

* Redis Pub/Sub
* SignalR Redis Backplane
* PostgreSQL persistence
* Distributed tracing
* Monitoring with Prometheus & Grafana

---

# 📈 Future Enhancements

* JWT Authentication
* Role-Based Authorization
* PostgreSQL
* Audit Logs
* Alert System
* Export to CSV / Excel
* Advanced Analytics
* OpenTelemetry

---

# 👨‍💻 Author

**tovi Goldstein**

Full-Stack Financial Monitoring Platform

Built with:

* ASP.NET Core
* React
* SignalR
* Redis
* Docker
* Kubernetes

---
