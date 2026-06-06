import { useState, useEffect } from "react";

const defaultBooking = {
  guestId: "",
  roomId: "",
  checkInDate: "",
  checkOutDate: "",
};

export default function Booking({ rooms, setRooms, setPage, fetchRooms }) {
  const [formData, setFormData] = useState(defaultBooking);
  const [guests, setGuests] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [guestsRes, bookingsRes] = await Promise.all([
          fetch("/api/guests"),
          fetch("/api/bookings"),
        ]);

        if (!guestsRes.ok || !bookingsRes.ok) {
          throw new Error("Failed to fetch data.");
        }

        const { data: guestsData } = await guestsRes.json();
        const { data: bookingsData } = await bookingsRes.json();

        setGuests(guestsData);
        setBookings(bookingsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.guestId || !formData.roomId || !formData.checkInDate || !formData.checkOutDate) {
      setError("All fields are required.");
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      const guest = guests.find(g => g._id === formData.guestId);
      const room = rooms.find(r => r.id === formData.roomId);

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          guestName: guest.fullName,
          roomType: room.type,
          status: "Confirmed",
          createdAt: new Date(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create booking");
      }

      // Update the room status to "oc" (occupied) in real-time
      if (setRooms) {
        const updatedRooms = rooms.map((room) =>
          room.id === formData.roomId
            ? { ...room, status: "oc", guest: { name: guests.find(g => g._id === formData.guestId)?.fullName } }
            : room
        );
        setRooms(updatedRooms);
      }

      // Fetch the updated rooms to reflect the changes immediately in the UI
      if (fetchRooms) {
        await fetchRooms();
      }

      const { data: newBooking } = await response.json();
      setBookings((current) => [newBooking, ...current]);
      setFormData(defaultBooking);
      if (setPage) setPage("rooms");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const availableRooms = rooms.filter(r => r.status === 'av');

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
          New Booking
        </h2>
        <p className="text-zinc-500 text-sm mt-1">
          Create a new room booking for a guest.
        </p>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl border border-zinc-200 shadow-sm max-w-4xl">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                GUEST
              </label>
              <select
                value={formData.guestId}
                onChange={handleChange("guestId")}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              >
                <option value="">Select a guest</option>
                {guests.map((guest) => (
                  <option key={guest._id} value={guest._id}>
                    {guest.fullName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                ROOM
              </label>
              <select
                value={formData.roomId}
                onChange={handleChange("roomId")}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              >
                <option value="">Select an available room</option>
                {availableRooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    Room {room.id} ({room.type})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                CHECK-IN DATE
              </label>
              <input
                type="date"
                value={formData.checkInDate}
                onChange={handleChange("checkInDate")}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                CHECK-OUT DATE
              </label>
              <input
                type="date"
                value={formData.checkOutDate}
                onChange={handleChange("checkOutDate")}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-3.5 rounded-xl font-semibold shadow-md shadow-blue-600/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? "Creating Booking..." : "Create Booking"}
          </button>
        </form>
      </div>

      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium max-w-4xl">
          Error: {error}
        </div>
      )}

      <div className="bg-white p-6 md:p-8 rounded-3xl border border-zinc-200 shadow-sm max-w-4xl mt-6">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-zinc-900">Current Bookings</h3>
        </div>
        {loading ? (
          <div className="rounded-3xl border border-dashed border-zinc-200 p-10 text-center text-zinc-500">
            Loading bookings...
          </div>
        ) : bookings.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-zinc-200 p-10 text-center text-zinc-500">
            No bookings yet — create one above
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-zinc-700">
              <thead>
                <tr className="border-b border-zinc-200 text-zinc-500">
                  <th className="py-3 pr-6">GUEST</th>
                  <th className="py-3 pr-6">ROOM</th>
                  <th className="py-3 pr-6">CHECK-IN</th>
                  <th className="py-3 pr-6">CHECK-OUT</th>
                  <th className="py-3 pr-6">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id} className="border-b border-zinc-100 hover:bg-zinc-50">
                    <td className="py-4 pr-6 font-semibold text-zinc-900">{booking.guestName}</td>
                    <td className="py-4 pr-6">Room {booking.roomId}</td>
                    <td className="py-4 pr-6">{new Date(booking.checkInDate).toLocaleDateString()}</td>
                    <td className="py-4 pr-6">{new Date(booking.checkOutDate).toLocaleDateString()}</td>
                    <td className="py-4 pr-6">
                      <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20">
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}