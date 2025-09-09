import taskModel from "../models/taskModel.js";

// Create a new task
export const createTask = async (req, res) => {
  console.log('req.user:', req.user);
  const { title, description, createdDate } = req.body;

  if (!title || !description || !createdDate) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const userId = req.user.id || req.user.userid;  

  if(!userId) return res.status(401).json({ message: "User ID missing in token" });

  try {
    const newTask = await taskModel.create({
      title,
      description,
      createdDate,
      user: userId,
    });
    res.status(201).json({ message: "New task created", newTask });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ message: "Error creating task", error: error.message });
  }
};

// Get all tasks
export const getAllTasks = async (req, res) => {
  try {
    
    const userId = req.user.id || req.user.userid;  
    const tasks = await taskModel.find({ user: userId }).populate('user', 'email'); 

    res.status(200).json({ tasks, message: "Tasks fetched successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error fetching tasks", error });
  }
};


// Update a task by ID
export const editTask = async (req, res) => {
  const { id } = req.params;
  try {
    const findTask = await taskModel.findById(id);
    if (!findTask) {
      return res.status(404).json({ message: "No task found" });
    }
    const updateTask = await taskModel.findByIdAndUpdate(id, req.body, { new: true });
    if (!updateTask) {
      return res.status(404).json({ message: "Task could not be updated" });
    }
    res.status(200).json({ message: "Task updated", updateTask });
  } catch (error) {
    res.status(500).json({ message: "Error updating task", error: error.message });
  }
};


// Delete a task by ID
export const deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedTask = await taskModel.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully", deletedTask });
  } catch (error) {
    res.status(500).json({ message: "Error deleting task", error });
  }
};

