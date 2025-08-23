const express = require("express");
const app = express();
const connectdb = require("./config/database")
const User = require("./models/user")

app.use(express.json());

app.post("/signup", async (req, res) => {
  const userObj = req.body;

  const user = new User(userObj);
  try {
    await user.save();
    res.status(200).send("User Added successfully");
  } catch (err) {
    res.status(500).send("error saving the user " + err.message);
  }
});

connectdb()
.then(() => {
    console.log("Database connection successful");
    app.listen(3000, () => {
        console.log("Server is successfully running on port 3000");
    });
})
.catch(err => {
    console.error("Database cannot be connected")
})