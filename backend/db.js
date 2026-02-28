const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        // Replace 'mongodb://localhost:27017/nexrora' with your Atlas URI for cloud
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/nexrora');
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;