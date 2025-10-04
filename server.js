const http = require("http")
const fs = require("fs")
const path = require("path")

const filePath = path.join(__dirname, "./db/todos.json");

const server = http.createServer((req, res)=>{
    console.log(req.method);
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    if(pathname === "/todos" && req.method === "GET"){
        const data = fs.readFileSync(filePath, "utf-8")
        res.writeHead(200, {
            "content-type" : "application/json"
        })
        res.end(data)
    } else if(pathname === "/todos" && req.method === "POST"){
        const newTodo = {
          title: "Enroll to Next Level Bootcamp",
          body: "I want to be a Pro Backend Developer!",
          createdAt: new Date().toISOString(),
        };
        const todos = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        todos.push(newTodo)
        console.log("todos", todos);
        fs.writeFileSync(filePath, JSON.stringify(todos), {
            encoding : "utf-8"
        });

        res.writeHead(201, {
            "content-type" : "Application/json"
        })

        const response = JSON.stringify({
          success: true,
          message: "Todo Created Successfully!",
          data: newTodo,
        });

        res.end(response)
    }

    else{
        res.end("Route not found")
    }



})

server.listen(5000, "localhost", ()=>{
    console.log("Server is listening to Port 5000");
})