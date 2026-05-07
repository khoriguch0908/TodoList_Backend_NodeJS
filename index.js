const express = require("express")
const app = express()
const port = 3000

app.get("/", (req, res, next) => {
    res.send("Todo List Home Page");
})

app.listen(port, () => {
    console.log("App is listening in PORT: ", port);
})