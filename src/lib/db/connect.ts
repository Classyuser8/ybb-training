import mongoose from 'mongoose'

type MongooseCache = {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined
}

const getMongoUri = () => {
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error('Missing MONGODB_URI in environment')
  return uri
}

export default async function connectDB() {
  const uri = getMongoUri()

  if (!globalThis.mongooseCache) {
    globalThis.mongooseCache = { conn: null, promise: null }
  }

  if (globalThis.mongooseCache.conn) return globalThis.mongooseCache.conn

  if (!globalThis.mongooseCache.promise) {
    globalThis.mongooseCache.promise = mongoose.connect(uri)
  }

  globalThis.mongooseCache.conn = await globalThis.mongooseCache.promise
  return globalThis.mongooseCache.conn
}

