import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongod = null;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/jobportal';
  
  try {
    // Attempt standard connection with 2.5s timeout
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    console.log(`[Database] Connected to MongoDB at ${uri}`);
    return;
  } catch (err) {
    console.warn(`[Database] Direct MongoDB connection failed (${err.message}). Starting in-memory fallback...`);
  }

  try {
    mongod = await MongoMemoryServer.create();
    const memoryUri = mongod.getUri();
    await mongoose.connect(memoryUri);
    console.log(`[Database] In-memory MongoDB started and connected successfully at ${memoryUri}`);
  } catch (memErr) {
    console.error(`[Database] Failed to start in-memory MongoDB: ${memErr.message}`);
    throw memErr;
  }
};

export const closeDB = async () => {
  await mongoose.disconnect();
  if (mongod) {
    await mongod.stop();
  }
};
