import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minLength:[3,"Name must be atleast 3 letters"]
    },
    message:{
        type:String,
        required:true,
        minLength:[4,'Message must contain Atleast 4 characters']
    }
})

export const Message = mongoose.model("Message",messageSchema)