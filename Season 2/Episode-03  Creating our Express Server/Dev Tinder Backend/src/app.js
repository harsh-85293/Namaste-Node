const express = require("express");

const app = express();

//only this will be taken by the server
app.use("/", (req, res) => {
    res.send("Hello from home page")
})

//these will not be taken by the server
app.use("/hello", (req, res) => {
    res.send("Hello hello hello")
})

//request handler
app.use("/test", (req, res) => {
    res.send("Hello from the server")
})

app.listen(3000, () => {
    console.log("Server is successfully running on port 3000");
});