import User from '../schema/userSchema.js';
import {catchAsyncError} from '../middlewares/catchAsyncError.js';
import ErrorHandler from '../middlewares/errorMiddleware.js';
import {generateToken} from '../utils/jwtToken.js';

export const userController = catchAsyncError(async (req, res, next) => {
  const {firstName, lastName, email, password, role} = req.body;
  if (!req.body) {
    return next(new ErrorHandler("Please provide all fields", 400));
    }
  if (!firstName || !lastName || !email || !password) {
    return next(new ErrorHandler("All fields are required", 400));
    }
    let user = await User.findOne({email});
    if (user) {
        return next(new ErrorHandler("User already exists", 400));
        }
    user = await User.create({
        firstName,
        lastName,
        email,
        password,
        role
        });
    await generateToken(user, "User created successfully",200, res);
})

export const login = catchAsyncError(async (req, res, next) => {
  const {email, password , role} = req.body;
  if (!email || !password ||!role) {
    return next(new ErrorHandler("Please provide email and password", 400));
  }
  let user = await User.findOne({email}).select("+password");
  if (!user) {
    return next(new ErrorHandler("Invalid email or password", 401));
  }
  const isPasswordMatched = await user.comparePassword(password);
  if (!isPasswordMatched) {
    return next(new ErrorHandler("Invalid email or password", 401));
  }
  if (user.role !== role) {
        return next(new ErrorHandler("You are not authorized to access this resource", 403));
  }
  await generateToken(user, "User Logged in successfully",200, res);
  });

  export const addAdmin = catchAsyncError(async (req, res, next) => {
    const {
      firstName,
        lastName,
        email,
        password,
        role
    } = req.body
    if (!req.body) {
    return next(new ErrorHandler("Please provide all fields", 400));
    }
  if (!firstName || !lastName || !email || !password || !role) {
    return next(new ErrorHandler("All fields are required", 400));
    }
    let isRegistered = await User.findOne({email});
    if (isRegistered) {
        return next(new ErrorHandler(`${isRegistered.role} already exists`, 400));
        }
    const admin= await User.create({
        firstName,
        lastName,
        email,
        password,
        role: "Admin"
    }); 
    await generateToken(admin, "Admin created successfully", 200, res);
  });