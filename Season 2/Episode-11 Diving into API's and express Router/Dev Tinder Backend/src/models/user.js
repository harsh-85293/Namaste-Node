const mongoose = require("mongoose")
const validator = require("validator");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
    {
    firstName : {
        type : String,
        required : true,
        minLength : 4,
        maxLength : 50,
    },
    lastName : {
        type : String
    },  
    emailId : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        validate(value){
            if(validator.isEmail(value) === false){
                throw new Error("Invalid email address " + value)
            }
        }
    },  
    password: {
        type : String,
        required : true,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error("Password is not strong" + value);
            }
        }
    }, 
    age: {
        type : Number
    }, 
    gender : {
        type : String,
        validate(value){
            if(!["male", "female", "other"].includes(value)){
                throw new Error("Gender data not valid");
            }
        }
    },
    photoUrl : {
        type : String,
        default : "https://tse2.mm.bing.net/th/id/OIP.GDzD9q-sQFLKPcjBMUOBOQHaHa?pid=Api&P=0&h=220",
        validate(value){
            if(!validator.isURL(value)){
                throw new Error("Invalid photo url" + value)
            }
        }
    },
    about : {
        type : String,
        default : "This is a default about of the user"
    },
    skills : {
        type : [String]
    },
}, {
        timestamps : true,
    }
);

userSchema.methods.getJWT = function () {
  return jwt.sign(
    { _id: this._id.toString(), emailId: this.emailId },
    "dev@tinder$790",
    { expiresIn: "7d" }
  );
};

userSchema.methods.validatePassword = async function (passwordInputByUser) {
  return await bcrypt.compare(passwordInputByUser, this.password);
};

const User = mongoose.model("User", userSchema);

module.exports = User;