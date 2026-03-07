
---

```markdown
# 🚀 Event Tracker: Distributed Event-Driven System

A production-ready event processing pipeline built with **TypeScript**, **RabbitMQ**, and **MySQL**. This system is designed to handle high-frequency user activity events asynchronously, ensuring data integrity and system resilience even during database downtime.

---

## 📺 Project Demo (Video)
Watch the full system walkthrough and resilience testing here:
👉 **[Watch on YouTube](https://youtu.be/m4JCrRLZvig)**

---

## 🔗 Repository
**URL**: [https://github.com/saiyasaswi-685/event_tracker](https://github.com/saiyasaswi-685/event_tracker)

---

## 🏗️ Architecture
The system follows a decoupled Microservices pattern to ensure high availability:

1.  **Producer Service**: A REST API built with Express and TypeScript that validates incoming events and publishes them to RabbitMQ.
2.  **RabbitMQ (Message Broker)**: Acts as a buffer and message distributor, ensuring zero data loss during high traffic or service downtime.
3.  **Consumer Service**: A background worker that pulls messages from the queue and persists them into the MySQL database.
4.  **MySQL Database**: Relational storage for long-term data persistence.

---

## ⚙️ Setup and Installation

### Prerequisites
* Docker and Docker Compose installed.

### Execution Steps
1. **Clone the repository**:
   ```bash
   git clone [https://github.com/saiyasaswi-685/event_tracker](https://github.com/saiyasaswi-685/event_tracker)

```

2. **Navigate to the project directory**:
```bash
cd event_tracker

```


3. **Start all services**:
```bash
docker-compose up -d --build

```



---

## 🧪 Testing and Validation (The Proof)

The system's reliability is verified through the following **5 specific Test Cases**:

### Test Cases Overview

| Test Case ID | Scenario | Action | Expected Outcome |
| --- | --- | --- | --- |
| **TC-01** | **End-to-End Flow** | Send valid JSON to API. | API returns `202 Accepted`; Record appears in MySQL. |
| **TC-02** | **Database Resilience** | Stop MySQL, then send 3 events. | API remains functional; 3 messages wait in RabbitMQ. |
| **TC-03** | **Fault Recovery** | Restart MySQL after TC-02. | Consumer automatically syncs queued messages to DB. |
| **TC-04** | **Schema Validation** | Send payload with missing fields. | API returns `400 Bad Request` validation error. |
| **TC-05** | **Scalability Test** | Increase consumer count. | Events are distributed across multiple consumers. |

### How to Run Tests Manually

1. **Publish a Test Event**:
```bash
curl -X POST http://localhost:8000/api/v1/events/track \
-H "Content-Type: application/json" \
-d '{"user_id": 101, "event_type": "click", "timestamp": "2026-03-07 10:00:00", "metadata": {"page": "checkout"}}'

```


2. **Simulate Database Crash**:
```bash
docker stop event_tracker-mysql-1

```


3. **Verify via Database**:
```bash
docker exec -it event_tracker-mysql-1 mysql -u root -proot_password -e "USE user_activity_db; SELECT * FROM user_activities;"

```


4. **Monitor RabbitMQ CLI (If UI is restricted)**:
```bash
docker exec event_tracker-rabbitmq-1 rabbitmqctl list_queues name messages_ready

```



---

## 🛠️ Design Decisions

* **TypeScript**: Used for strict typing and better maintainability of service logic.
* **Asynchronous Processing**: Used RabbitMQ to allow the API to remain responsive under heavy load (Fail-safe mechanism).
* **Self-Healing**: Docker `restart: always` policies ensure services reconnect automatically after a crash.
* **Dockerization**: Every component is containerized to ensure environment consistency across Dev and Prod.

---

## 👨‍💻 Author

**Surya / saiyasaswi-685**
Developer & Distributed Systems Enthusiast

```

---


```