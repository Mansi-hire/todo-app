const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static("public"));

let todos = [];

app.get("/api/todos", (req, res) => {
    res.json(todos);
});

app.post("/api/todos", (req, res) => {
    const task = req.body.task;
    if (task && task.trim()) {
        todos.push(task);
        return res.json({ message: "Task added" });
    }
    res.status(400).json({ message: "Invalid task" });
});

app.listen(3000, () => console.log("To-Do App running on port 3000"));
