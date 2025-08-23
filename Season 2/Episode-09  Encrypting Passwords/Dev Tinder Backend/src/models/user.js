const mongoose = require("mongoose")
const validator = require("validator");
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
})

const User= mongoose.model("User", userSchema) 

module.exports = User