import express from "express"
import { createTask, getAllTasks, editTask, deleteTask } from "../controllers/taskController.js"
import { isLogged } from "../middleware/auth.js"

const router = express.Router()

// Get all tasks
router.get('/', isLogged, getAllTasks)

// Create a new task
router.post('/', isLogged, createTask)

// Update task by ID
router.patch('/:id', isLogged, editTask)

// Delete task by ID
router.delete('/:id', isLogged, deleteTask)

export default router
