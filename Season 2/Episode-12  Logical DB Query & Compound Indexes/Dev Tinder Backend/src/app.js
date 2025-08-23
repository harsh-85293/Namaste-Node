const express = require("express");
const app = express();
const connectdb = require("./config/database");
const User = require("./models/user");
const cookieParser = require("cookie-parser")

app.use(express.json());
app.use(cookieParser())

const authRouter = require("./routes/auth")
const basicRouter = require("./routes/basic")
const profileRouter = require("./routes/profile")
const requestRouter = require("./routes/request")

app.use("/", authRouter);
app.use("/", basicRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);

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
