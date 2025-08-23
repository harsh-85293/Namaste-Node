const express = require("express")
const userRouter = express.Router();
const {userAuth} = require("../middlewares/auth")
const User = require("../models/user");
const connectionRequest = require("../models/connectionRequest")

const usersafedata = "firstName, lastName, photoUrl age gender about skills"

//Get all pending connection request for the loggedin user
userRouter.get("/user/requests/recieved", userAuth, async(req, res) => {

    try {
        const loggedinUser = req.user;
        const connectionRequests = await connectionRequest.find({
            toUserId : loggedinUser._id,
            status : "interested"
        }).populate(
            "fromUserId", 
            ["firstName", "lastName"]
        )
        res.json({
            message : "Data fetched successfully",
            data : connectionRequest
            
        })
    } 
    catch (err) {
        req.status(400).send("Error: " + err.message)
    }
})

userRouter.get("/user/connections", userAuth, async(req, res) => {
    try {
        const loggedinUser = await ConnectionRequest.find({
            $or : [
                {toUserId : loggedinUser._id, status : "accepted"},
                {fromUserId : loggedinUser._id, status : "accepted"}
            ]
        }).populate("fromUserId", usersafedata)
          .populate("toUserId", usersafedata)
        
        const data = connectionRequest.map((row) => {
            if(row.fromUserId.toString() === loggedinUser._id.toString()) {
                return row.toUserId;
            }
            return row.fromUserId;
        });
        res.json({connectionRequest})
    } 
    catch (err) {
        res.status(400).send({message : err.message})
    }
})

module.exports = userRouter























// // Feed API - get all the users from the database
// basicRouter.get("/feed", async (req, res) => {
//     try {
//         const users = await User.find({});
//         if (users.length === 0) {
//             res.send("No user found");
//         } else {
//             console.log(users);
//             res.send(users);
//         }
//     }
//     catch (err) {
//         res.status(400).send("Something went wrong");
//     }
// });

// // user API to find the single user by email
// basicRouter.get("/user", async (req, res) => {
//     // getting user from body
//     const userEmail = req.body.emailId;
//     try {
//         const user = await User.findOne({ emailId: userEmail });
//         if (!user) {
//             res.status(404).send("User not found");
//         } else {
//             res.send(user);
//         }
//     }
//     catch (err) {
//         res.status(400).send("Something went wrong");
//     }
// });

// basicRouter.delete("/user", async (req, res) => {
//     const userId = req.body.userId;

//     try {
//         const user = await User.findByIdAndDelete(userId);
//         if (!user) {
//             return res.status(404).send("User not found");
//         }
//         res.send("User deleted Successfully");
//     } 
//     catch (err) {
//         res.status(400).send("Something went wrong");
//     }
// });

// // patch user API - updating the data of user
// basicRouter.patch("/user/:userId", async (req, res) => {
//     const userId = req.params?.userId;
//     const data = req.body;

//     try {
//         const allowedUpdates  = ["userId","photoUrl", "about", "gender", "age"];
      
//         const isAllowed  = Object.keys(data).every(x => allowedUpdates.includes(k))
        
//         if(!isAllowed){
//           res.status(400).send("Update not allowed");
//         }
//         if(data?.skills.length > 10){
//             throw new Error("Skills should not be more than 10")
//         }
//         const user = await User.findByIdAndUpdate(
//             userId,          // ✅ pass id directly
//             data,
//             { new: true, runValidators: true }  // ✅ correct options
//         );
//         if (!user) {
//             return res.status(404).send("User not found");
//         }
//         console.log(user);
//         res.send("User updated successfully");
//     }
//     catch (err) {
//         res.status(400).send("Update failed: " + err.message);
//     }
// });

// module.exports = basicRouter;