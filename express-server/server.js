const express = require("express")
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../db/todos.json");

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.send("Welcome to ToDo App Server")
})

app.get("/todos", (req, res) => {
  const todos = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  res.status(200).json({
    success: true,
    message: "Todos retrieved successfully",
    data: todos,
  });
});

app.post("/todos", (req, res) => {
        const todos = JSON.parse(fs.readFileSync(filePath, "utf-8"));

        const newTodo = req.body;
        console.log(newTodo);

        // const newTodo = {
        //     title: "Enroll to Next Level Bootcamp",
        //     body: "I want to be a Pro Backend Developer!",
        //     createdAt: new Date().toISOString(),
        // };

         todos.push(newTodo);
         fs.writeFileSync(filePath, JSON.stringify(todos), {
           encoding: "utf-8",
         });

         res.status(201).json({
            success : true,
            message : "Todo created Successfully",
            data : newTodo
         })
});

app.get("/todos/:id", (req, res) => {
   const id = Number(req.params.id);
   const todos = JSON.parse(fs.readFileSync(filePath, "utf-8"))
   const todo = todos.find((t) => t.id === id)
  res.status(200).json({
    success : true,
    message : "Single ToDo retrieved successfully",
    data : todo
  })
});
app.patch("/todos/:id", (req, res) => {
   const id = Number(req.params.id);
   let todos = JSON.parse(fs.readFileSync(filePath, "utf-8"))
   const todo = todos.find((t) => t.id === id)
   const newTodoMessage = "I want to be a Typescript Technocrat";
   todo.body=newTodoMessage
   todos = todos.filter((t) => t.id !== id)
   todos.push(todo)
   fs.writeFileSync(filePath, JSON.stringify(todos), { encoding: "utf-8" });
    res.status(201).json({
    success : true,
    message : "Todo Updated Successfully",
    data : todo
  })
});


app.listen(5000, ()=>{
    console.log("Server is litening to PORT 5000");
})