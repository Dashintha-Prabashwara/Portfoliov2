import mongoose from 'mongoose';
import dns from 'dns';

// Fix for Node.js querySrv ECONNREFUSED when resolving MongoDB Atlas SRV records on local networks/Windows
function setupDns() {
  try {
    dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
  } catch {
    // Ignore in environments where custom DNS servers cannot be set
  }
}
setupDns();

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development and multiple function invocations in serverless environments.
 */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connectToDatabase(retries = 2) {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      'Please define the MONGODB_URI environment variable inside .env.local'
    );
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    setupDns();
    const opts = {
      bufferCommands: true,
      maxPoolSize: 10,
      minPoolSize: 1,
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    };

    cached.promise = mongoose.connect(uri, opts).then((m) => {
      return m;
    });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (e) {
    cached.promise = null;
    cached.conn = null;
    if (retries > 0) {
      setupDns();
      await new Promise((r) => setTimeout(r, 600));
      return connectToDatabase(retries - 1);
    }
    throw e;
  }
}

export default connectToDatabase;
