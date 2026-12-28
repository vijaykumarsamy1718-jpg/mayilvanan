import mongoose from 'mongoose';

let connected = false;

export function isDatabaseConnected(): boolean {
  return connected && mongoose.connection.readyState === 1;
}

export async function connectDatabase(): Promise<boolean> {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    connected = false;
    console.info(
      '[MongoDB] MONGODB_URI is not set. Running API in read-only seed fallback mode until configured.'
    );
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      dbName: 'mayilvanan',
    });
    connected = true;
    console.info('[MongoDB] Connected successfully.');

    mongoose.connection.on('disconnected', () => {
      connected = false;
    });
    mongoose.connection.on('reconnected', () => {
      connected = true;
    });

    return true;
  } catch (err) {
    connected = false;
    const message = err instanceof Error ? err.message : 'Unknown connection error';
    console.warn(`[MongoDB] Connection unavailable (${message}). Using fallback mode.`);
    return false;
  }
}

export async function disconnectDatabase(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    connected = false;
  }
}
