import mongoose from "mongoose";

export const dbConnection=()=>{
    mongoose.connect(process.env.MONGO_URL,{
        dbName:'HPL',
    }).then(()=>{
        console.log("Connected to db")
    }).catch(err=>{
        console.log(`Error while connecting DB ${err}`)
    })
}