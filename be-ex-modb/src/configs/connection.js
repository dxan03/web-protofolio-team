import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/data");

        console.log('connected');
    } catch (error) {
        console.error('gagal connection', error.message);
        process.exit(1);

    }

}
