import mongoose from "mongoose";
import validator from "validator";
import jwt from "jsonwebtoken";

const userSchema= new mongoose.Schema({
  firstName: {
    type: String,
    required: true, 
    minlength: [3, "First name must be at least 3 characters long"],
  },
  lastName: {   
    type: String,
    required: true,
    minlength: [3, "Last name must be at least 3 characters long"],
},
    email: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: (value) => validator.isEmail(value),
            message: "Invalid email format",
        },
        },
    password: {
        type: String,  
        required: true,
        minlength: [7, "Password must be at least 7 characters long"],
        select:false
        },
        role:{
            type: String,
            enum: ["User", "Admin","Captain"],
            default: "user",
        },
        avatar: {
            public_id:String,
            url: String,
        },  
})

userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {    
    const bcrypt = await import("bcrypt");
    this.password = await bcrypt.default.hash(this.password, 10);
  } 
    next();
});

userSchema.methods.comparePassword = async function (enteredPassword) {
  const bcrypt = await import("bcrypt");    
    return await bcrypt.default.compare(enteredPassword, this.password);
}

userSchema.methods.generateJSONWebToken = function () {
        return jwt.sign({ id: this._id ,role: this.role}, process.env.JWT_SECRET_KEY, {
        expiresIn: process.env.JWT_EXPIRES || "7d",
        });
}

const User = mongoose.model("User", userSchema);
export default User;