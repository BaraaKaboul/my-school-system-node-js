const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('../config/db');

const seedSubject = require('./subjectSeeder');

dotenv.config();

const runSeeders = async () => {
  try {
    await connectDB();
    console.log('🚀 Connected to MongoDB');

    await seedSubject();

    console.log('🌱 All seeders executed successfully');
    mongoose.connection.close();
  } catch (err) {
    console.error('❌ Error seeding database:', err);
    mongoose.connection.close();
  }
};

runSeeders();
