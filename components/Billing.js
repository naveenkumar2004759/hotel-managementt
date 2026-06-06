import { useState, useEffect } from "react";

export default function Billing({ rooms, setRooms }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/bookings");
        if (!res.ok) throw new Error("Failed to fetch billing data.");
        const { data } = await res.json();
        setBookings(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const getRoomPrice = (roomId) => {
    const room = rooms?.find((r) => r.id === roomId);
    return room ? room.price : 0;
  };

  const calculateNights = (checkIn, checkOut) => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1; // Minimum 1 night
  };

  const handleGenerateInvoice = async (booking, totalAmount) => {
    setProcessingId(booking._id);
    setError(null);
    try {
      const res = await fetch("/api/billing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: booking._id,
          guestName: booking.guestName,
          roomId: booking.roomId,
          amount: totalAmount,
          status: "Paid",
          billedAt: new Date(),
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to save billing details.");
      }

      alert(`Invoice generated and saved for ${booking.guestName}\nTotal Amount: ₹${totalAmount.toLocaleString("en-IN")}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessingId(null);
    }
  };

  const handleCheckout = async (booking) => {
    setProcessingId(booking._id);
    setError(null);
    try {
      const res = await fetch(`/api/bookings/${booking._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Checked Out", checkedOutAt: new Date() }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to check out booking.");
      }

      // update local bookings list
      setBookings((cur) => cur.map((b) => (b._id === booking._id ? { ...b, status: "Checked Out" } : b)));

      // mark room available again
      if (setRooms) {
        setRooms((curRooms) =>
          curRooms.map((r) => (r.id === booking.roomId ? { ...r, status: "av", guest: null } : r))
        );
      }

      alert(`Checked out ${booking.guestName}. Room ${booking.roomId} is now available.`);
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
          Billing & Invoices
        </h2>
        <p className="text-zinc-500 text-sm mt-1">
          Manage guest billing, calculate totals, and generate invoices.
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium max-w-5xl">
          Error: {error}
        </div>
      )}

      <div className="bg-white p-6 md:p-8 rounded-3xl border border-zinc-200 shadow-sm max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-semibold text-zinc-900">Recent Transactions</h3>
        </div>
        
        {loading ? (
          <div className="rounded-3xl border border-dashed border-zinc-200 p-10 text-center text-zinc-500">
            Loading billing data...
          </div>
        ) : bookings.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-zinc-200 p-10 text-center text-zinc-500">
            No billing records available yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-zinc-700">
              <thead>
                <tr className="border-b border-zinc-200 text-zinc-500">
                  <th className="py-3 pr-6 font-semibold">GUEST</th>
                  <th className="py-3 pr-6 font-semibold">ROOM</th>
                  <th className="py-3 pr-6 font-semibold">STAY DURATION</th>
                  <th className="py-3 pr-6 font-semibold">RATE</th>
                  <th className="py-3 pr-6 font-semibold">TOTAL DUE</th>
                  <th className="py-3 pr-6 font-semibold">ACTION</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => {
                  const nights = calculateNights(booking.checkInDate, booking.checkOutDate);
                  const rate = getRoomPrice(booking.roomId);
                  const total = nights * rate;

                  return (
                    <tr key={booking._id} className="border-b border-zinc-100 hover:bg-zinc-50">
                      <td className="py-4 pr-6 font-semibold text-zinc-900">{booking.guestName}</td>
                      <td className="py-4 pr-6">Room {booking.roomId}</td>
                      <td className="py-4 pr-6">
                        {nights} {nights === 1 ? "night" : "nights"}
                        <div className="text-xs text-zinc-400 mt-0.5">
                          {new Date(booking.checkInDate).toLocaleDateString()} - {new Date(booking.checkOutDate).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="py-4 pr-6">₹{rate.toLocaleString("en-IN")}</td>
                      <td className="py-4 pr-6 font-bold text-zinc-900">₹{total.toLocaleString("en-IN")}</td>
                      <td className="py-4 pr-6">
                        <button 
                          onClick={() => handleGenerateInvoice(booking, total)}
                          disabled={processingId === booking._id}
                          className="px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg font-medium text-xs transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {processingId === booking._id ? "Saving..." : "Generate Invoice"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}