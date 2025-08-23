const validator = require("validator")

const validatesignupdata = (req) => {
    const {firstName, lastName, emailId, password} = req.body;

    if(!firstName || !lastName){
        throw new Error("NAME IS NOT VALID");
    }

    else if(!validator.isEmail(emailId)){
        throw new Error("Email is not a valid email")
    }
    else if(!validator/validator.isStrongPassword(password)){
        throw new Error("password is too weak")
    }
}

module.exports = {
    validatesignupdata
}