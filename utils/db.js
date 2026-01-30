 const mongoose = require('mongoose');

const urlDb = 'mongodb://localhost:27017/proyecto-basico-express-movies';

const connect = async () => {
  try {
    await mongoose.connect(urlDb);
    console.log('Connected with DB successfully');
  } catch (error) {
    console.log('Error connecting to DB');
  }
};

module.exports = { connect };

