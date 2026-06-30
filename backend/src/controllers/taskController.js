const prisma = require("../prisma/prisma");

const getTasks = async (req, res) => {
    try {
        const tasks = await prisma.task.findMany();

        res.json(tasks);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const createTask = async (req, res) => {
    try {
<<<<<<< HEAD
        const { title, category, priority, dueDate } = req.body;

        const newTask = await prisma.task.create({
            data: {
                title,
                category: category || "Geral",
                priority: priority || "Média",
                dueDate: dueDate ? new Date(dueDate) : null,

=======
        const { title } = req.body;

        const newTask = await prisma.task.create({
            data: {
                title
>>>>>>> 549795e390327c9c82d1b4034db9e775df94608c
            }
        });

        res.status(201).json({
            message: "Tarefa criada com sucesso",
            task: newTask
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const updateTask = async (req, res) => {
<<<<<<< HEAD
  try {
    const id = parseInt(req.params.id);

    const { title, completed, category, priority, dueDate } = req.body;

    const data = {};

    if (title !== undefined) {
      data.title = title;
    }

    if (completed !== undefined) {
      data.completed = completed;
    }

    if (category !== undefined) {
        data.category = category;
    }   

    if (priority !== undefined) {
        data.priority = priority;
    } 

    if (dueDate !== undefined) {
        data.dueDate = dueDate ? new Date(dueDate) : null;
    }

    const updatedTask = await prisma.task.update({
      where: {
        id,
      },
      data,
    });

    res.json({
      message: "Tarefa atualizada",
      task: updatedTask,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
=======
    try {
        const id = parseInt(req.params.id);

        const { title, completed } = req.body;

        const updatedTask = await prisma.task.update({
            where: {
                id
            },
            data: {
                title,
                completed
            }
        });

        res.json({
            message: "Tarefa atualizada",
            task: updatedTask
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

>>>>>>> 549795e390327c9c82d1b4034db9e775df94608c
const deleteTask = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        await prisma.task.delete({
            where: {
                id
            }
        });

        res.json({
            message: "Tarefa removida"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};