import clientPromise from "../../lib/mongodb";

export default async function handler(req, res) {
  const client = await clientPromise;
  const db = client.db(); // Use the database from your connection string

  switch (req.method) {
    case "POST":
      try {
        const newBookingData = req.body;
        const result = await db.collection("bookings").insertOne(newBookingData);
        const newBooking = { ...newBookingData, _id: result.insertedId };
        res.status(201).json({ success: true, data: newBooking });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    case "GET":
      try {
        const bookings = await db.collection("bookings").find({}).sort({ checkInDate: -1 }).toArray();
        res.status(200).json({ success: true, data: bookings });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    default:
      res.setHeader("Allow", ["GET", "POST"]);
      res.status(405).end(`Method ${req.method} Not Allowed`);
      break;
  }
}