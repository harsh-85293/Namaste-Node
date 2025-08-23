const express = require("express");

const app = express();

const {adminAuth, userAuth} = require("./middlewares/auth");

app.get("/getuserdata", (req, res) => {
    try{
        throw new Error("This is a test error")
    }
    catch(err){
        res.status(500).send("Some error contact our support team")
    }
});

//Handle error -> this is also a middleware
app.use("/", (err, req, res, next) => {
    if(err){
        //Log your errror
        res.status(500).send("Something went wrong")
    }
});

//Handle Auth Middleware for all request GET, POST, PATCH and DELETE
app.use("/admin", adminAuth)

app.post("/user/login", (req, res) => {
    res.send("User logged in successfully")
})

app.get("/user", userAuth, (req, res) => {
    res.send("User sent the data");
});

app.get("/admin/getalldata", (req, res) => {
    res.send("all data sent");
});

app.get("/admin/deletealldata", (req, res) => {
    res.send("all data deleted");
});

app.listen(3000, () => {
    console.log("Server is successfully running on port 3000");
});