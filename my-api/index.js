const express = require("express");
const app = express();
app.use(express.json());

app.get("/",(req, res) => {
    res.send("hello from my backend");
});

app.get("/about",(req, res) =>{
    res.send("this is the about page");
})

let tasks = [
    {id: 1, title: "Learn Express", done: false },
    {id:2, title: "Built to do APIs", done: false },
];
app.get("/tasks",(req, res) =>{
    res.json(tasks);
});
app.post("/tasks",(req, res) =>{
    const newTasks = {
        id: tasks.length+1,
        title: req.body.title,
        done: false,
    };
    tasks.push(newTasks);
    res.status(201).json(newTasks);
});
app.listen(3000, () => console.log("Server running on port 3000"));