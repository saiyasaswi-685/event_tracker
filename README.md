

### 🚀 Updated README.md

```markdown
# 🚀 Event Tracker: Distributed Event-Driven System

A production-ready event processing pipeline built with **TypeScript**, **RabbitMQ**, and **MySQL**. This system is designed to handle high-frequency user activity events asynchronously, ensuring data integrity and system resilience even during database downtime.

---

## 📺 Project Demo (Video)
Watch the full system walkthrough and resilience testing here:
👉 **[Watch on YouTube](https://youtu.be/m4JCrRLZvig)**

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

## 🧪 Testing and Validation (Test Cases)

### **TC-01: End-to-End Flow (Happy Path)**

* **Action**: Send a valid JSON payload to the API.
* **Command**:
```bash
curl -X POST http://localhost:8000/api/v1/events/track -H "Content-Type: application/json" -d '{"user_id": 101, "event_type": "login", "timestamp": "2026-03-07 12:00:00", "metadata": {"status": "success"}}'

```


* **Outcome**: API returns `202 Accepted` and the record appears in the MySQL database.

### **TC-02: Database Resilience (Fault Tolerance)**

* **Action**: Stop the MySQL container and send events.
* **Command**:
```bash
docker stop event_tracker-mysql-1
curl -X POST http://localhost:8000/api/v1/events/track -H "Content-Type: application/json" -d '{"user_id": 102, "event_type": "buffered", "timestamp": "2026-03-07 12:05:00", "metadata": {"test": "offline"}}'

```


* **Outcome**: API remains functional; messages are safely stored in the RabbitMQ "Ready" state.

### **TC-03: Fault Recovery (Self-Healing)**

* **Action**: Restart the MySQL container and verify data.
* **Command**:
```bash
docker start event_tracker-mysql-1
# After 10 seconds, check the database:
docker exec -it event_tracker-mysql-1 mysql -u root -proot_password -e "USE user_activity_db; SELECT * FROM user_activities;"

```


* **Outcome**: The Consumer service (configured with `restart: always`) reconnects and automatically syncs the buffered messages to the database.

### **TC-04: Schema Validation**

* **Action**: Send a payload with missing required fields.
* **Command**:
```bash
curl -X POST http://localhost:8000/api/v1/events/track -H "Content-Type: application/json" -d '{"user_id": 104}'

```


* **Outcome**: API returns a validation error (`400 Bad Request`), preventing corrupt data from entering the queue.

### **TC-05: Horizontal Scalability**

* **Action**: Increase the number of consumers.
* **Command**:
```bash
docker-compose up -d --scale consumer-service=3

```


* **Outcome**: RabbitMQ distributes events across all 3 consumer instances for parallel processing.

---

## 🛠️ Design Decisions

* **TypeScript**: Implemented for strict typing and improved maintainability.
* **Asynchronous Processing**: Leveraged RabbitMQ to keep the API responsive under heavy load.
* **Self-Healing**: Docker `restart: always` policies ensure services reconnect automatically after a crash.
* **Containerization**: Full Docker integration for environment consistency.

---

## 👨‍💻 Author

**Sai Yasaswi Bandaru / saiyasaswi-685**
Developer & Distributed Systems Enthusiast

```



