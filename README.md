
---

# 🚀 Event Tracker: Distributed Event-Driven System

A **production-ready event processing pipeline** built with **TypeScript, RabbitMQ, Docker, and MySQL**.
This system processes **high-frequency user activity events asynchronously**, ensuring **data integrity, scalability, and resilience** even during **database downtime**.

The architecture follows a **decoupled microservices pattern**, where services communicate through a **message broker**, making the system **fault-tolerant and highly available**.

---

# 📺 Project Demo

Watch the **full system walkthrough and resilience testing**:

👉 **Watch on YouTube:**
`<https://youtu.be/m4JCrRLZvig>`

The demo includes:

* End-to-end event tracking
* RabbitMQ message buffering
* Database failure simulation
* Automatic system recovery

---

# 🏗️ System Architecture

This project follows a **Distributed Event-Driven Architecture**.

```
Client Request
     │
     ▼
Producer Service (Express + TypeScript)
     │
     ▼
RabbitMQ Message Broker
     │
     ▼
Consumer Worker Service
     │
     ▼
MySQL Database
```

### Flow Explanation

1️⃣ Client sends event data through API request.

2️⃣ **Producer Service**

* Validates the incoming payload.
* Publishes the event to **RabbitMQ queue**.

3️⃣ **RabbitMQ**

* Acts as a **message buffer**.
* Prevents data loss during high traffic or database downtime.

4️⃣ **Consumer Service**

* Reads events from the queue.
* Inserts them into **MySQL database**.

5️⃣ **MySQL**

* Stores all user activity events permanently.

---

# 🧱 Technology Stack

| Component        | Technology        |
| ---------------- | ----------------- |
| Backend          | Node.js + Express |
| Language         | TypeScript        |
| Message Broker   | RabbitMQ          |
| Database         | MySQL             |
| Containerization | Docker            |
| Orchestration    | Docker Compose    |

---

# ⚙️ Setup and Installation

## 📌 Prerequisites

Make sure the following tools are installed:

* **Docker**
* **Docker Compose**
* **Git**

---

# 📥 Step 1 — Clone the Repository

```bash
git clone https://github.com/saiyasaswi-685/event_tracker
```

---

# 📁 Step 2 — Navigate to the Project Folder

```bash
cd event_tracker
```

---

# ▶️ Step 3 — Start All Services

Build and start all containers:

```bash
docker-compose up -d --build
```

This command will start:

* Producer API service
* Consumer worker service
* RabbitMQ server
* MySQL database

---

# 🔎 Verify Running Containers

```bash
docker ps
```

You should see containers similar to:

```
event_tracker-producer
event_tracker-consumer
event_tracker-mysql
event_tracker-rabbitmq
```

---

# 🧪 Testing and Validation (Test Cases)

---

# TC-01: End-to-End Flow (Happy Path)

### Action

Send a valid event payload to the API.

### Command

```bash
curl -X POST http://localhost:8000/api/v1/events/track \
-H "Content-Type: application/json" \
-d '{
"user_id": 101,
"event_type": "login",
"timestamp": "2026-03-07 12:00:00",
"metadata": {"status": "success"}
}'
```

### Expected Outcome

* API returns **202 Accepted**
* Event is pushed to **RabbitMQ queue**
* Consumer processes message
* Record appears in **MySQL database**

---

# TC-02: Database Resilience (Fault Tolerance)

### Action

Stop the MySQL container and send events.

### Stop MySQL

```bash
docker stop event_tracker-mysql-1
```

### Send Event

```bash
curl -X POST http://localhost:8000/api/v1/events/track \
-H "Content-Type: application/json" \
-d '{
"user_id": 102,
"event_type": "buffered",
"timestamp": "2026-03-07 12:05:00",
"metadata": {"test": "offline"}
}'
```

### Expected Outcome

* API still returns **202 Accepted**
* Event is stored safely in **RabbitMQ queue**
* Messages appear in **Ready state**

This proves the system **does not lose events even when database is down**.

---

# TC-03: Fault Recovery (Self-Healing)

### Action

Restart the MySQL container.

```bash
docker start event_tracker-mysql-1
```

Wait **10 seconds** for services to reconnect.

### Verify Database

```bash
docker exec -it event_tracker-mysql-1 \
mysql -u root -proot_password \
-e "USE user_activity_db; SELECT * FROM user_activities;"
```

### Expected Outcome

* Consumer reconnects automatically
* Buffered events are processed
* Data is inserted into MySQL

This demonstrates **automatic system recovery**.

---

# TC-04: Schema Validation

### Action

Send an invalid payload (missing fields).

```bash
curl -X POST http://localhost:8000/api/v1/events/track \
-H "Content-Type: application/json" \
-d '{"user_id": 104}'
```

### Expected Outcome

API returns:

```
400 Bad Request
```

or

```
Validation Error
```

Invalid data is **rejected before entering the queue**.

---

# 🛠️ Key Design Decisions

## TypeScript

Used for:

* Static typing
* Reduced runtime errors
* Better maintainability

---

## Asynchronous Processing

RabbitMQ enables:

* High throughput
* Non-blocking API responses
* Reliable message delivery

---

## Fault Tolerance

System remains functional when:

* Database crashes
* Services restart
* Traffic spikes occur

---

## Self-Healing System

Docker restart policies ensure:

```
restart: always
```

Services automatically reconnect after failure.

---

## Containerization

Using Docker ensures:

* Consistent development environment
* Easy deployment
* Platform independence

---

# 📂 Project Structure

```
event_tracker
│
├── producer-service
│   ├── controllers
│   ├── routes
│   ├── services
│   └── app.ts
│
├── consumer-service
│   └── worker.ts
│
├── docker-compose.yml
│
└── README.md
```

---

# 📊 Key Features

✔ Distributed architecture
✔ Message queue buffering
✔ Fault tolerance
✔ Self-healing recovery
✔ Schema validation
✔ High scalability

---

# 👨‍💻 Author

**Sai Yasaswi Bandaru**

GitHub:
[https://github.com/saiyasaswi-685](https://github.com/saiyasaswi-685)

---

