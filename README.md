This is a backend API for managing daily tasks. Users can create tasks, view today's tasks, and mark tasks as complete.
The API is built using Node.js, Express, and MongoDB.



Features-
1.Create a new task with title, description, and due date.
2.Get all tasks due today.
3.Mark a task as completed.


Technology Stack-
Node.js
Express.js
MongoDB
Mongoose
dotenv


API Endpoints
POST /api/tasks - Create a new task
GET /api/tasks/today - Get today's tasks
PATCH /api/tasks/:id/complete - Mark a task as complete
