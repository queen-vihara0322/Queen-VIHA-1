// MongoDB connection (shared by session / settings / site)
const { MongoClient } = require("mongodb");

let client = null;
let db = null;

async function connect() {
  if (db) return db;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI env එක set කරලා නෑ.");

  client = new MongoClient(uri, { serverSelectionTimeoutMS: 15000 });
  await client.connect();
  db = client.db(process.env.MONGODB_DB || "queenviha");

  await db.collection("auth").createIndex({ number: 1 });
  console.log("🍃 MongoDB connected");
  return db;
}

function col(name) {
  if (!db) throw new Error("MongoDB connect වෙලා නෑ.");
  return db.collection(name);
}

module.exports = { connect, col };
