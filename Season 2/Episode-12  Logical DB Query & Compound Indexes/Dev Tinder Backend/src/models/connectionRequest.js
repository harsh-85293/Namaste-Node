//This will define the connection between any two users

const mongoose = require("mongoose")

const connectionRequestSchema = new mongoose.Schema({
    fromUserId : {
        type : mongoose.Schema.Types.ObjectId,
        required : true,//making this a mnadatory field
    },
    toUserId : {
        type : mongoose.Schema.Types.ObjectId,
        required : true,
    },
    status : {
        type : String,
        required : true,
        enum : {
            values :["ignore", "interested", "rejected", "accepted"],
            message : `{VALUE} is incorrect status type`
        }
    }
},
{
    timestamps : true,
}
)

//Compound index
//Now this query will become very fast
//-1 -> ascending order
connectionRequestSchema.index({
    fromUserId : 1, //1 means ascending order
    toUserId : 1
})

//pre('save', …) is a Mongoose middleware that runs before a document is saved (doc.save() / Model.create() etc.).
connectionRequestSchema.pre("save", function(){
    const connectionRequest = this;
    //check if from userid and touser id is same
    if(connectionRequest.fromUserId.equals(this.toUserId)){
        throw new Error("You cannot send connection request")
    }
    next();
})

const connectionRequestModel = new mongoose.model("connectionRequestSchema", connectionRequestSchema)

module.exports = connectionRequestModel;