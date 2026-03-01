# 👨‍💻 Author

Shavez Mohammad
Senior Technical Conusltant (Node.js + MongoDB)

# 🚚 ShipMate Logistics API

ShipMate is a containerized Logistics & Shipment Tracking backend service built using Node.js, Express, MongoDB, and Docker.

It provides secure shipment lifecycle management with role-based access control and real-time tracking capabilities.

---

## ✨ Features

- JWT Authentication
- Role-Based Access (Admin / Agent)
- Shipment Creation & Management
- Shipment Status Lifecycle
- Tracking ID System
- Shipment History Logging
- Dockerized API & MongoDB
- Clean Modular Architecture

---

## 🏗 Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Docker & Docker Compose

---

## 🚀 Running the Project (Docker)

Make sure Docker Desktop is running.

### Build & Start Services

```bash
docker-compose up --build
```

API will be available at:
```code
http://localhost:5000
```
### 🔐 Authentication Flow

- /api/auth/register
- /api/auth/login

### 📦 Shipment APIs

- /api/shipments
- /api/shipments
- /api/shipments/track/:trackingId
- /api/shipments/:id/status

### 📌 Shipment Status Lifecycle

- Created
- In Transit
- Out for Delivery
- Delivered

### 🛡 Role-Based Access

- Admin: Create and update shipments
- Agent: View shipments
- Public: Track shipment by tracking ID