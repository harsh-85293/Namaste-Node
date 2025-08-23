const express = require("express");

const app = express();

//this will handle all Http method api calls to /user
app.use("/user", (req, res) => {
    res.send("hahahahahaha")
})

//this will only handle GET call to /user
app.get("/user", (req, res) => {
    res.send({firstName : "Harsh", lastName : "Ramchandani"});
})

app.post("/user", (req, res) => {
    console.log("Save data to the database");
    res.send("Data successfully saved to the data");
})

app.delete("/user", (req, res) => {
    res.send("Deleted successfully")
})

//this will match all Http method API calls to /test
app.use("/test", (req, res) => {
    res.send("Hello from home page")
})

app.listen(3000, () => {
    console.log("Server is successfully running on port 3000");
});