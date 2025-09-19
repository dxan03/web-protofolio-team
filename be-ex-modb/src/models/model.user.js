import mongoose from "mongoose";

// schema model untuk user 
const userSchema = new mongoose.Schema({
    _id: { type: ObjectId },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true } // ubah ke String
},
    { timestamps: true });

export const User = mongoose.model('user', userSchema)




