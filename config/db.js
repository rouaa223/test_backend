const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    mongoose.connect('mongodb://localhost:27017/testDB')

    console.log('MongoDB connecté ');
  } catch (err) {
    console.log('Erreur MongoDB:', err);
    process.exit(1);
  }
};

module.exports = connectDB;
