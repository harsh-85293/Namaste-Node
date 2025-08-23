const express = require("express");
const app = express();
const connectdb = require("./config/database");
const User = require("./models/user");

app.use(express.json());

// signup api for signing the user
app.post("/signup", async (req, res) => {
    const data = req.body;
    const user = new User(data);

    try {
        await user.save();
        res.send("User added successfully");
    } 
    catch (err) {
        res.status(400).send("Error in saving the user:" + err.message);
    }
});

// Feed API - get all the users from the database
app.get("/feed", async (req, res) => {
    try {
        const users = await User.find({});
        if (users.length === 0) {
            res.send("No user found");
        } else {
            console.log(users);
            res.send(users);
        }
    }
    catch (err) {
        res.status(400).send("Something went wrong");
    }
});

// user API to find the single user by email
app.get("/user", async (req, res) => {
    // getting user from body
    const userEmail = req.body.emailId;
    try {
        const user = await User.findOne({ emailId: userEmail });
        if (!user) {
            res.status(404).send("User not found");
        } else {
            res.send(user);
        }
    }
    catch (err) {
        res.status(400).send("Something went wrong");
    }
});

app.delete("/user", async (req, res) => {
    const userId = req.body.userId;

    try {
        const user = await User.findByIdAndDelete(userId);
        if (!user) {
            return res.status(404).send("User not found");
        }
        res.send("User deleted Successfully");
    } 
    catch (err) {
        res.status(400).send("Something went wrong");
    }
});

// patch user API - updating the data of user
app.patch("/user/:userId", async (req, res) => {
    const userId = req.params?.userId;
    const data = req.body;

    try {
        const allowedUpdates  = ["userId","photoUrl", "about", "gender", "age"];
      
        const isAllowed  = Object.keys(data).every(x => allowedUpdates.includes(k))
        
        if(!isAllowed){
          res.status(400).send("Update not allowed");
        }
        if(data?.skills.length > 10){
            throw new Error("Skills should not be more than 10")
        }
        const user = await User.findByIdAndUpdate(
            userId,          // ✅ pass id directly
            data,
            { new: true, runValidators: true }  // ✅ correct options
        );
        if (!user) {
            return res.status(404).send("User not found");
        }
        console.log(user);
        res.send("User updated successfully");
    }
    catch (err) {
        res.status(400).send("Update failed: " + err.message);
    }
});

connectdb()
  .then(async () => {
    console.log("Database connection successful");

    try {
      await User.init(); // ensure unique indexes
      app.listen(3000, () =>
        console.log("Server is successfully running on port 3000")
      );
    } catch (err) {
      console.error("Error initializing User model:", err.message);
      process.exit(1); // stop server if init fails
    }
  })
  .catch((err) => {
    console.error("Database cannot be connected:", err.message);
  });
