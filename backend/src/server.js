const express = require("express");
const cors = require("cors");

<<<<<<< HEAD
const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");
=======
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");
>>>>>>> 549795e390327c9c82d1b4034db9e775df94608c

const app = express();

app.use(cors());
app.use(express.json());

app.use("/tasks", taskRoutes);
<<<<<<< HEAD
app.use("/auth", authRoutes);

app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
=======

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
>>>>>>> 549795e390327c9c82d1b4034db9e775df94608c
});