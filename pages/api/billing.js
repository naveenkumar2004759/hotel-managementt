import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const options = {};

let client;
let clientPromise;

if (!process.env.MONGODB_URI) {
  throw new Error("Please add your Mongo URI to .env.local");
}

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default async function handler(req, res) {
  try {
    const client = await clientPromise;
    const db = client.db();
    
    if (req.method === "POST") {
      const newBilling = req.body;
      const result = await db.collection("billing").insertOne(newBilling);
      res.status(201).json({ data: { ...newBilling, _id: result.insertedId } });
    } else if (req.method === "GET") {
      const billingData = await db.collection("billing").find({}).sort({ billedAt: -1 }).toArray();
      res.status(200).json({ data: billingData });
    } else {
      res.setHeader("Allow", ["POST", "GET"]);
      res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    res.status(500).json({ error: "Unable to process billing request." });
  }
}