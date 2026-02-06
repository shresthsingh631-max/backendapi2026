const mongoose = require('mongoose');

const liveMongodb = "mongodb+srv://shresthsingh631_db_user:ram123@cluster0.ha1aiwi.mongodb.net/aistudent?appName=Cluster0";
const localdb = "mongodb://127.0.0.1:27017/aistudent";

const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI || liveMongodb;
        await mongoose.connect(uri);
        console.log('MongoDB connected to', uri.startsWith('mongodb+srv') ? 'Atlas (SRV)' : uri);
    } catch (error) {
        console.error('Primary MongoDB connection failed:', error.message || error);
        // fallback to local DB
        try {
            await mongoose.connect(localdb);
            console.log('MongoDB connected to localdb');
        } catch (err) {
            console.error('Fallback local MongoDB connection failed:', err.message || err);
            // Do not rethrow to avoid unhandled rejection when caller doesn't await
            return;
        }
    }
};

module.exports = connectDB;