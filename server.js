const express = require('express');
const path = require('path');
const app = express();
const PORT = 8000;
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let tasks = [
    { id: 1, text: "Learn JS", completed: false},
    { id: 2, text: "Build project", completed: false}
];

app.get('/api/tasks', (req,res) => {
    res.json(tasks);
});

app.post('/api/tasks', (req,res) => {
    const { text } = req.body;
    if(!text){
        return res.status(400).json({msg: "Task is required"});
    }
    const newTask = {
        id: tasks.length + 1,
        text,
        completed: false 
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.put('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);
    if(!task){
        return res.status(404).json({msg: "Task not found"});
    }
    task.completed = !task.completed;
    res.json(task);
});

app.delete('/api/tasks/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const index = tasks.findIndex(i => i.id === id);
    if (index === -1){
        return res.status(404).json({msg: "Task not found"});
    }
    tasks.splice(index, 1);
    res.json({msg: "Deleted"});
});

app.listen(PORT, () => {
    console.log("Server is Running ");
});