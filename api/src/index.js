import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

import connectDB from './config/db.js';
import app from './app.js';

const PORT = process.env.PORT || 4001;

const startServer = async () => {
  try {
    await connectDB();

    app.on('error', (error) => {
      console.log('ERROR', error);
      throw error;
    });

    app.listen(PORT, () => {
      console.log(`Server is running on : ${PORT}`);
    });
  } catch (error) {
    console.log('MongoDB connection failed: ', error.message);
  }
};

startServer();
