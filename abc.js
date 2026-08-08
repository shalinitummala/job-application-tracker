const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://tummalashalini87_db_user:Uu2sJAXPdB7pYldf@cluster0.u9hen6a.mongodb.net/?appName=Cluster0"

async function test() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("✅ Connected successfully!");
  } catch (err) {
    console.error("❌ Connection failed:", err);
  } finally {
    await client.close();
  }
}

test();