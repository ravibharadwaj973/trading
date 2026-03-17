const mongoose =require("mongoose")

const MONGODB_URI = "mongodb://localhost:27017/trading"

const connectDB = async () => {
    try {

        await mongoose.connect(MONGODB_URI);
        console.log('🍃 MongoDB Connected successfully');
    } catch (err) {
        console.error('❌ MongoDB Connection Error:', err.message);
        process.exit(1); // Stop the app if DB fails
    }
};

module.exports={connectDB};