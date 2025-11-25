📌 Kalvium TaskFlow API

A simple Task Management REST API built using Node.js + Express + JSON file storage.

🚀 How to Run the Project Locally
1. Clone or Extract the Project
cd kalvium-taskflow-api

2. Install dependencies
npm install

3. Start the server (development mode)
npm run dev

4. Server will run at
http://localhost:3000

🌐 Deployed API URL
https://your-render-url.onrender.com


(Replace with your actual URL)

📡 API Endpoints Documentation
Base URL
https://your-render-url.onrender.com/api/tasks

1️⃣ GET All Tasks

GET /api/tasks
Returns all stored tasks.

2️⃣ Create a New Task

POST /api/tasks
Body example:

{
  "title": "Buy milk",
  "description": "Need to grab from supermarket",
  "priority": "high"
}


Allowed priorities:
low, medium, high, urgent

Response Example
{
  "taskId": "TASK-173221221",
  "title": "Buy milk",
  "description": "Need to grab from supermarket",
  "priority": "high",
  "status": "pending",
  "createdAt": "2025-01-01T10:00:00.000Z"
}
