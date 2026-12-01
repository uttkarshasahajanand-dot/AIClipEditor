import mongoose from "mongoose";

/**
 * One shared MongoDB connection. In development Next.js reloads modules often,
 * so the connection promise is kept on `globalThis` to avoid opening a new
 * connection on every reload.
 */
type Cache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
const g = globalThis as typeof globalThis & { __mongoose?: Cache };
const cache: Cache = (g.__mongoose ??= { conn: null, promise: null });

export async function connectDB(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  if (cache.conn) return cache.conn;
  cache.promise ??= mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 8000 });
  try {
    cache.conn = await cache.promise;
  } catch (err) {
    // Let the next request try again instead of reusing a failed promise.
    cache.promise = null;
    throw err;
  }
  return cache.conn;
}
