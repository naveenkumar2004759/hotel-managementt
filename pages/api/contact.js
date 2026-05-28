import clientPromise from "../../mongodb";

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const client = await clientPromise;
      const db = client.db(); // Use the default database from your connection string

      const { name, email, subject, message } = req.body;

      if (!name || !email || !subject || !message) {
        return res.status(400).json({ message: "All fields are required." });
      }

      const result = await db.collection("contact_requests").insertOne({
        name,
        email,
        subject,
        message,
        createdAt: new Date(),
        status: "new",
      });

      res.status(201).json({ message: "Request submitted successfully!", id: result.insertedId });
    } catch (e) {
      console.error(e);
      res.status(500).json({ message: "An error occurred while submitting the request." });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}