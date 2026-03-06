

# Event Tracker: Distributed Event-Driven System

A production-ready event processing pipeline built with **TypeScript**, **RabbitMQ**, and **MySQL**. This system is designed to handle high-frequency user activity events asynchronously, ensuring data integrity and system resilience.

## 🔗 Repository

**URL**: [https://github.com/saiyasaswi-685/event_tracker](https://github.com/saiyasaswi-685/event_tracker)

---

## 🏗️ Architecture

The system follows a decoupled Microservices pattern:

1. **Producer Service**: A REST API built with Express and TypeScript that validates incoming events and publishes them to RabbitMQ.
2. **RabbitMQ (Message Broker)**: Acts as a buffer and message distributor, ensuring zero data loss during high traffic or service downtime.
3. **Consumer Service**: A background worker that pulls messages from the queue and persists them into the MySQL database.
4. **MySQL Database**: Relational storage for long-term data persistence.

---

## ⚙️ Setup and Installation

### Prerequisites

* Docker and Docker Compose installed.

### Execution Steps

1. **Clone the repository**:
```bash
git clone https://github.com/saiyasaswi-685/event_tracker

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

## 🧪 Testing and Validation

The system's reliability is verified through the following **5 specific Test Cases**:

### Test Cases Overview

| Test Case ID | Scenario | Action | Expected Outcome |
| --- | --- | --- | --- |
| **TC-01** | **End-to-End Flow** | Send a valid JSON payload to the API. | API returns `202 Accepted`; Record appears in MySQL. |
| **TC-02** | **Database Resilience** | Stop MySQL container, then send 3 events. | API remains functional; 3 messages wait in RabbitMQ "Ready" state. |
| **TC-03** | **Fault Recovery** | Restart MySQL container after TC-02. | Consumer automatically processes the queued messages into the DB. |
| **TC-04** | **Schema Validation** | Send a payload with missing required fields. | API returns `400 Bad Request` with validation error. |
| **TC-05** | **Scalability Test** | Increase consumer count: `docker-compose up -d --scale consumer-service=3`. | Events are distributed across multiple consumers for parallel processing. |

### How to Run Tests Manually

1. **Publish a Test Event**:
```bash
curl -X POST http://localhost:8000/api/v1/events/track \
-H "Content-Type: application/json" \
-d '{"user_id": 101, "event_type": "click", "timestamp": "2026-03-06 21:40:00", "metadata": {"page": "checkout"}}'

```


2. **Verify via Database**:
```bash
docker exec -it event_tracker-mysql-1 mysql -u root -proot_password -e "USE user_activity_db; SELECT * FROM user_activities;"

```


3. **Monitor RabbitMQ Dashboard**:
Open `http://localhost:15672` (Username/Password: `guest`).

---

## 🛠️ Design Decisions

* **TypeScript**: Used for strict typing and better maintainability of service logic.
* **Asynchronous Processing**: Used RabbitMQ to allow the API to remain responsive under heavy load.
* **Dockerization**: Every component is containerized to ensure the environment remains consistent across different development and production setups.

---

### Final Check for You:

1. Save this as `README.md` in your folder.
2. Ensure you have **pushed** your latest code to the GitHub link you provided.
3. **Would you like me to help you write the answers for the manual submission questionnaire now?**