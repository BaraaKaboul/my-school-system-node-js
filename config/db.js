const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL).then(() => {
            console.log(`Connected to MongoDB ${mongoose.connection.host}`)
        });
    } catch (error) {
        console.log('MongoDB error');
    }
}
module.exports = connectDB;