const express = require("express");
const app = express();
const connectdb = require("./config/database");
const User = require("./models/user");

app.use(express.json());

//signup api for signing the user
app.post("/signup", async (req, res) => {
    const data = req.body;
    const user = new User(data)

    try {
        await user.save();
        res.send("User added successfully")

    } catch (err) {
        res.status(400).send("Error in saving the user:" + err.message)
    }
})

// Feed API - get all the users form the database
app.get("/feed", async (req, res) => {

    try {
        const users = await User.find({})
        if (users.length === 0) {
            res.send("No user found")
        } else {
            console.log(users);
            res.send(users)
        }
    }
    catch (err) {
        res.status(400).send("Something went wrong")
    }

})

//user API to find the single user by by email
app.get("/user", async (req, res) => {
    //getting user from body
    const userEmail = req.body.emailId;
    try {
        const users = await User.findOne({ emailId: userEmail })
        if (users.length === 0) {
            res.status(400).send("User not found")
        } else {

            // console.log(users)
            res.send(users)
        }
    }
    catch (err) {
        res.status(400).send("Something went wrong")
    }
})

app.delete("/user", async (req, res) => {
    const userId = req.body.userId;

    try {
        const users = await User.findByIdAndDelete(userId);
        res.send("User deleted Successfully")

    } catch (err) {
        res.status(400).send("Something went wrong")
    }
})

// patch user API - updating the data of user
app.patch("/user", async (req, res) => {
    const userId = req.body.userId;
    const data = req.body;

    try {
        const user = await User.findByIdAndUpdate({ _id: userId }, data, { returnDocument: "before" });
        console.log(user)
        res.send("User updated successfully")

    } catch (err) {
        res.status(400).send("Something went wrong")
    }
})

connectdb()
  .then(async () => {
    console.log("Database connection successful");
    await User.init(); // ensure unique indexes
    app.listen(3000, () => console.log("Server is successfully running on port 3000"));
  })
  .catch(() => console.error("Database cannot be connected"));
