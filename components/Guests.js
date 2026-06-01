import { useState, useEffect } from "react";

const defaultGuest = {
  fullName: "",
  phone: "",
  email: "",
  nationality: "",
  idType: "Aadhaar",
  idNumber: "",
};

export default function Guests({ setPage }) {
  const [formData, setFormData] = useState(defaultGuest);
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGuests = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/guests");
        if (!res.ok) {
          throw new Error("Could not fetch guests.");
        }
        const { data } = await res.json();
        setGuests(data.reverse()); // Show newest first
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchGuests();
  }, []);

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setError("Full Name, Phone, and Email are required.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/guests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, status: "Registered", registeredAt: new Date() }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to register guest");
      }

      const { data: newGuest } = await response.json();
      setGuests((current) => [newGuest, ...current]);
      setFormData(defaultGuest);
      if (setPage) setPage("dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
          Register Guest
        </h2>
        <p className="text-zinc-500 text-sm mt-1">
          Add a new guest to the directory.
        </p>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl border border-zinc-200 shadow-sm max-w-4xl">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                FULL NAME
              </label>
              <input
                type="text"
                placeholder="e.g. Arjun Kumar"
                value={formData.fullName}
                onChange={handleChange("fullName")}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                PHONE
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange("phone")}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                EMAIL
              </label>
              <input
                type="email"
                placeholder="arjun@example.com"
                value={formData.email}
                onChange={handleChange("email")}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                NATIONALITY
              </label>
              <input
                type="text"
                placeholder="Indian"
                value={formData.nationality}
                onChange={handleChange("nationality")}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                ID TYPE
              </label>
              <select
                value={formData.idType}
                onChange={handleChange("idType")}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              >
                <option>Aadhaar</option>
                <option>PAN</option>
                <option>Passport</option>
                <option>Driver's License</option>
              </select>
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                ID NUMBER
              </label>
              <input
                type="text"
                placeholder="ID number"
                value={formData.idNumber}
                onChange={handleChange("idNumber")}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-3.5 rounded-xl font-semibold shadow-md shadow-blue-600/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? "Registering..." : "Register guest"}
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
          <h3 className="text-xl font-semibold text-zinc-900">Registered guests</h3>
        </div>
        {loading ? (
          <div className="rounded-3xl border border-dashed border-zinc-200 p-10 text-center text-zinc-500">
            Loading guests...
          </div>
        ) : guests.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-zinc-200 p-10 text-center text-zinc-500">
            No guests yet — register above
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-zinc-700">
              <thead>
                <tr className="border-b border-zinc-200 text-zinc-500">
                  <th className="py-3 pr-6">NAME</th>
                  <th className="py-3 pr-6">PHONE</th>
                  <th className="py-3 pr-6">EMAIL</th>
                  <th className="py-3 pr-6">ID</th>
                  <th className="py-3 pr-6">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {guests.map((guest) => (
                  <tr key={guest._id} className="border-b border-zinc-100 hover:bg-zinc-50">
                    <td className="py-4 pr-6 font-semibold text-zinc-900">{guest.fullName}</td>
                    <td className="py-4 pr-6">{guest.phone}</td>
                    <td className="py-4 pr-6">{guest.email}</td>
                    <td className="py-4 pr-6">{guest.idNumber}</td>
                    <td className="py-4 pr-6 text-zinc-600">{guest.status}</td>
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