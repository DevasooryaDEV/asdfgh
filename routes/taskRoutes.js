const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const router = express.Router();

// Path to your tasks file
const kalviumFilePath = path.join(__dirname, '../data/task.json');

// Helper: read tasks
async function readTasks() {
    try {
        const data = await fs.readFile(kalviumFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            return []; // If file doesn't exist, return empty array
        }
        throw error;
    }
}

// Helper: write tasks
async function writeTasks(tasks) {
    await fs.writeFile(kalviumFilePath, JSON.stringify(tasks, null, 2));
}

// ===============================
//      GET ALL TASKS
// ===============================
router.get('/', async (req, res) => {
    try {
        const tasks = await readTasks();
        res.json(tasks);
    } catch (error) {
        console.error("Error reading tasks:", error);
        res.status(500).json({ error: "Failed to retrieve tasks" });
    }
});

// ===============================
//      CREATE NEW TASK
// ===============================
router.post('/', async (req, res) => {
    try {
        const { title, description, priority } = req.body;

        // Validation
        if (!title || !priority) {
            return res.status(400).json({
                error: "Title and priority are required fields"
            });
        }

        const allowedPriorities = ["low", "medium", "high", "urgent"];
        if (!allowedPriorities.includes(priority)) {
            return res.status(400).json({
                error: "Priority must be low, medium, high, or urgent"
            });
        }

        // Read existing tasks
        const tasks = await readTasks();

        // Create new task
        const newTask = {
            taskId: "TASK-" + Date.now(),
            title: title.trim(),
            description: description || "",
            priority,
            status: "pending",
            createdAt: new Date().toISOString()
        };

        tasks.push(newTask);

        // Save changes
        await writeTasks(tasks);

        res.status(201).json(newTask);
    } 
    catch (error) {
        console.error("Error adding task:", error);
        res.status(500).json({ error: "Failed to create task" });
    }
});

module.exports = router;
