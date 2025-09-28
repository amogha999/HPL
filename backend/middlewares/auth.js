import { catchAsyncError } from "./catchAsyncError.js";
import jwt from "jsonwebtoken";
import ErrorHandler from "./errorMiddleware.js";
import User from "../schema/userSchema.js";

export const isAdminAuthenticated = catchAsyncError(async(req, res, next) => {
  const token=req.cookies.adminToken;
    if (!token) {
        return next(new ErrorHandler("Please login to access this resource", 400));
    }
    const decodedData = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = await User.findById(decodedData.id);
    if (req.user.role !== "Admin" ) {
        return next(new ErrorHandler("You are not authorized to access this resource", 403));
    }
    next();
});

export const isUserAuthenticated = catchAsyncError(async(req, res, next) => {
  const token=req.cookies.userToken;
    if (!token) {
        return next(new ErrorHandler("Please login to access this resource", 400));
    }
    const decodedData = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = await User.findById(decodedData.id);
    if (req.user.role !== "User") {
        return next(new ErrorHandler("You are not authorized to access this resource", 403));
    }
    next();
});

export const isCaptainAuthenticated = catchAsyncError(async(req, res, next) => {
  const token=req.cookies.captainToken;
    if (!token) {
        return next(new ErrorHandler("Please login to access this resource", 400));
    }
    const decodedData = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = await User.findById(decodedData.id);
    if (req.user.role !== "Captain") {
        return next(new ErrorHandler("You are not authorized to access this resource", 403));
    }
    next();
});