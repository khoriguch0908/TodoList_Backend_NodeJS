const express = require("express")
const app = express()
const port = 3000
const bodyParser = require("body-parser");
const uuid = require("uuid");

//Middlewares


const todos = [{
    id: 1,
    desc: "Write Python Code",
    completed: false,
},
{
    id: 2,
    desc: "Write Javascript code",
    completed: true,

},
];

app.use(express.json());


// GET, POST, PUT, DELETE, PATCH
app.get("/", (req, res, next) => {
    res.send("Todo List Home Page");
});

app.get("/todos", (req, res) => {
    res.json(todos);
}
);
app.get("/todos/:id", (req, res) => {
    console.log(req.params.id);
    let todo = todos.filter((todo) => todo.id == req.params.id)
    res.json(todo);
});

app.post("/todos", (req, res) => {
    let body = req.body;
    console.log(body);
    todos.push({id: uuid.v4(), ...body});
    res.json(todos);
});

app.put("/todos/:id", (req, res) => {
    res.json([]);
});

app.delete("/todos/:id", (req, res) => {
    res.json([]);
});


app.listen(port, () => {
    console.log("App is listening in PORT: ", port);
});