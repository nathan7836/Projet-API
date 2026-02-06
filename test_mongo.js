const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://127.0.0.1:27017/social_network_db';

const testConnection = async () => {
    try {
        console.log('Attempting to connect to:', MONGO_URI);
        await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
        console.log('Successfully connected to MongoDB!');
        process.exit(0);
    } catch (error) {
        console.error('Connection failed:', error);
        process.exit(1);
    }
};

testConnection();
