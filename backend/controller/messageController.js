import { Message } from "../schema/messageSchema.js"
import { catchAsyncError } from "../middlewares/catchAsyncError.js"
import ErrorHandler from "../middlewares/errorMiddleware.js"

export const sendMessage= catchAsyncError(async(req,res,next)=>{
    const{name,message}=req.body
    if(!name||!message){
        return next(new ErrorHandler("Please enter all fields",400))
    }
    await Message.create({name,message})
    res.status(200).json({
        sucess:true,
        message:"Message Sent Successfully"
    })
})