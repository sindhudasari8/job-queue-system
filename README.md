# Distributed Job Queue Data Processing System

## Overview

This project implements an asynchronous background job processing system for handling large data import workflows.

Processing large datasets synchronously can block API threads and slow down applications. This system solves that problem by introducing a Redis-based job queue that processes tasks asynchronously using worker processes.

The API accepts CSV uploads, pushes jobs to a queue, and background workers process them independently. This architecture improves system scalability and responsiveness.

---

## Architecture

The system follows a producer–consumer architecture.


Client (CSV Upload)
│
▼
Node.js API Server
│
▼
Redis Job Queue (BullMQ)
│
▼
Worker Processes
│
▼
CSV Processing & Validation


### Components

**API Server**
- Handles incoming requests
- Uploads CSV files
- Creates jobs in the Redis queue

**Redis Queue**
- Stores background jobs
- Ensures reliable task processing

**Worker Processes**
- Consume jobs from queue
- Parse CSV data
- Validate and process records

---

## Key Features

- Asynchronous background processing
- Distributed worker architecture
- CSV file ingestion pipeline
- Data validation and transformation
- Job queue management with Redis
- Scalable data processing system

---

## Tech Stack

### Backend
- Node.js
- Express.js

### Queue System
- Redis
- BullMQ

### Data Processing
- CSV Parser

### Tools
- Postman
- Git
- VS Code

---

## How the System Works

1. User uploads a CSV dataset via API.
2. API server creates a job in the Redis queue.
3. Worker processes listen to the queue.
4. Workers retrieve jobs and process the CSV data.
5. Data validation and transformation occurs in the worker layer.

This decouples heavy processing from the main application server.

---

## Example Dataset


productName,price,brand
Nike Shoes,120,Nike
Adidas Shoes,100,Adidas


Workers process this dataset asynchronously without blocking the API.

---

## Project Structure


job-queue-system
│
├── controllers
├── queues
├── workers
├── services
├── uploads
├── server.js
└── package.json


---

## Running the Project

### 1. Install Dependencies


npm install


---

### 2. Start Redis Server


redis-server


---

### 3. Start API Server


node server.js


Server runs at:


http://localhost:3000


---

### 4. Start Worker Process


node workers/jobWorkers.js


Workers will begin listening for jobs from the queue.

---

## Testing the System

You can test using **Postman**.

POST request:


http://localhost:3000/upload


Body → form-data

Key | Type | Value
--- | --- | ---
file | file | CSV dataset

The API will create a job and workers will process it asynchronously.

---

## Example Output

Console output from worker:


Processing job 1
Valid records: 20
Invalid records: 3
Import completed

## Important Note

This project demonstrates a simplified distributed job queue architecture used in real production systems.

The data processing rules and dataset included in this repository are simplified examples. Real-world systems often process millions of records using similar asynchronous job pipelines.

---

## Future Improvements

- Job monitoring dashboard
- Retry mechanism for failed jobs
- Job prioritization
- Distributed worker scaling
- Integration with persistent database storage
- Metrics and logging for queue performance

---

## Learning Outcomes

This project demonstrates:

- Asynchronous system design
- Background job processing
- Queue-based architectures
- Scalable data ingestion pipelines
- Worker-based parallel processing

These concepts are widely used in large-scale backend systems.
