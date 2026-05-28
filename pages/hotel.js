import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function Hotel() {
  const router = useRouter();

  const [page, setPage] = useState("dashboard");
  const [liveTime, setLiveTime] = useState("");

  const [rooms, setRooms] = useState([
    { id: "101", floor: 1, type: "Standard", price: 2500, status: "av", guest: null },
    { id: "102", floor: 1, type: "Standard", price: 2500, status: "oc", guest: { name: "John Doe" } },
    { id: "103", floor: 1, type: "Deluxe", price: 4000, status: "av", guest: null },
    { id: "104", floor: 1, type: "Deluxe", price: 4000, status: "mt", guest: null },
    { id: "105", floor: 1, type: "Deluxe", price: 4000, status: "rs", guest: { name: "Jane Smith" } },
    { id: "201", floor: 2, type: "Standard", price: 2500, status: "av", guest: null },
    { id: "202", floor: 2, type: "Deluxe", price: 4000, status: "av", guest: null },
    { id: "203", floor: 2, type: "Suite", price: 8000, status: "oc", guest: { name: "Peter Jones" } },
    { id: "204", floor: 2, type: "Suite", price: 8000, status: "av", guest: null },
    { id: "205", floor: 2, type: "Standard", price: 2500, status: "av", guest: null },
    { id: "301", floor: 3, type: "Deluxe", price: 4000, status: "av", guest: null },
    { id: "302", floor: 3, type: "Deluxe", price: 4000, status: "av", guest: null },
    { id: "303", floor: 3, type: "Suite", price: 8000, status: "rs", guest: { name: "Mary Williams" } },
    { id: "304", floor: 3, type: "Suite", price: 8000, status: "av", guest: null },
    { id: "305", floor: 3, type: "Deluxe", price: 4000, status: "oc", guest: { name: "David Brown" } },
    { id: "401", floor: 4, type: "Premium Suite", price: 15000, status: "av", guest: null },
    { id: "402", floor: 4, type: "Premium Suite", price: 15000, status: "mt", guest: null },
    { id: "403", floor: 4, type: "Presidential", price: 25000, status: "av", guest: null },
    { id: "404", floor: 4, type: "Premium Suite", price: 15000, status: "oc", guest: { name: "Susan Garcia" } },
    { id: "405", floor: 4, type: "Presidential", price: 25000, status: "av", guest: null },
  ]);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");

    if (loggedIn !== "true") {
      router.push("/");
      return;
    }

    const timer = setInterval(() => {
      setLiveTime(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    router.push("/");
  };

  const totalRooms = rooms.length;
  const availableRooms = rooms.filter((r) => r.status === "av").length;
  const occupiedRooms = rooms.filter((r) => r.status === "oc").length;
  const reservedRooms = rooms.filter((r) => r.status === "rs").length;
  const maintenanceRooms = rooms.filter((r) => r.status === "mt").length;

  const getStatusStyles = (status) => {
    switch (status) {
      case "av":
        return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20";
      case "oc":
        return "bg-blue-50 text-blue-700 ring-1 ring-blue-700/10";
      case "rs":
        return "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20";
      case "mt":
        return "bg-red-50 text-red-700 ring-1 ring-red-600/10";
      default:
        return "bg-zinc-50 text-zinc-700 ring-1 ring-zinc-500/20";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "av": return "Available";
      case "oc": return "Occupied";
      case "rs": return "Reserved";
      case "mt": return "Maintenance";
      default: return "Unknown";
    }
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /> },
    { id: "rooms", label: "Rooms", icon: <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /> },
    { id: "guests", label: "Guests", icon: <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /> },
    { id: "bookings", label: "Bookings", icon: <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /> },
    { id: "billing", label: "Billing", icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /> }
  ];

  const getCardHoverStyle = (status) => {
    switch (status) {
      case "av":
        return "hover:border-emerald-300 hover:shadow-emerald-600/10";
      case "oc":
        return "hover:border-blue-300 hover:shadow-blue-600/10";
      case "rs":
        return "hover:border-amber-300 hover:shadow-amber-600/10";
      case "mt":
        return "hover:border-red-300 hover:shadow-red-600/10";
      default:
        return "hover:border-zinc-300 hover:shadow-zinc-600/10";
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 flex flex-col">
      {/* TOPBAR */}
      <nav className="sticky top-0 z-40 bg-white border-b border-zinc-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-sm shadow-blue-600/20">
            <span className="text-white text-xl font-bold tracking-tight">G</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-900 leading-none">
              Grand Java
            </h1>
            <p className="text-xs font-medium text-zinc-500 mt-1">
              Property Management
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-sm font-medium text-zinc-500">{liveTime}</div>
          <button
            onClick={logout}
            className="text-sm font-medium text-zinc-500 hover:text-red-600 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign out
          </button>
        </div>
      </nav>

      <div className="flex flex-1 max-w-[1600px] w-full mx-auto">
        {/* SIDEBAR */}
        <aside className="w-64 flex-shrink-0 border-r border-zinc-200 bg-white/50 min-h-[calc(100vh-73px)] p-4 hidden md:block">
          <div className="space-y-1.5 mt-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all group ${
                  page === item.id
                    ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-600/20"
                    : "text-zinc-500 hover:bg-white hover:text-blue-700 hover:shadow-sm border border-transparent hover:border-zinc-200"
                }`}
              >
                <svg className={`w-5 h-5 transition-colors ${page === item.id ? "text-white" : "text-zinc-400 group-hover:text-blue-600"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  {item.icon}
                </svg>
                {item.label}
              </button>
            ))}
          </div>
        </aside>

        {/* CONTENT */}
        <main className="flex-1 p-6 md:p-10">
          
          {/* DASHBOARD */}
          {page === "dashboard" && (
            <div className="animate-in fade-in duration-300">
              <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
                  Overview
                </h2>
                <p className="text-zinc-500 text-sm mt-1">
                  Here's what's happening at your property today.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-8">
                <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm relative overflow-hidden group hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                  <div className="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-32 h-32 text-zinc-900" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  </div>
                  <p className="text-zinc-500 font-semibold text-sm">Total Rooms</p>
                  <h3 className="text-4xl font-black text-zinc-900 mt-2">{totalRooms}</h3>
                </div>

                <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-3xl border border-emerald-100 shadow-sm relative overflow-hidden group hover:shadow-md hover:-translate-y-0.5 hover:border-emerald-200 transition-all duration-300">
                  <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-32 h-32 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <p className="text-emerald-700 font-semibold text-sm">Available</p>
                  <h3 className="text-4xl font-black text-emerald-600 mt-2">{availableRooms}</h3>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-3xl border border-blue-100 shadow-sm relative overflow-hidden group hover:shadow-md hover:-translate-y-0.5 hover:border-blue-200 transition-all duration-300">
                  <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-32 h-32 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  </div>
                  <p className="text-blue-700 font-semibold text-sm">Occupied</p>
                  <h3 className="text-4xl font-black text-blue-700 mt-2">{occupiedRooms}</h3>
                </div>

                <div className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-3xl border border-amber-100 shadow-sm relative overflow-hidden group hover:shadow-md hover:-translate-y-0.5 hover:border-amber-200 transition-all duration-300">
                  <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-32 h-32 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  </div>
                  <p className="text-amber-700 font-semibold text-sm">Reserved</p>
                  <h3 className="text-4xl font-black text-amber-600 mt-2">{reservedRooms}</h3>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-white p-6 rounded-3xl border border-red-100 shadow-sm relative overflow-hidden group hover:shadow-md hover:-translate-y-0.5 hover:border-red-200 transition-all duration-300">
                  <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-32 h-32 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <p className="text-red-700 font-semibold text-sm">Maintenance</p>
                  <h3 className="text-4xl font-black text-red-600 mt-2">{maintenanceRooms}</h3>
                </div>
              </div>
            </div>
          )}

          {/* ROOMS */}
          {page === "rooms" && (
            <div className="animate-in fade-in duration-300">
              <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
                  Rooms
                </h2>
                <p className="text-zinc-500 text-sm mt-1">
                  Manage availability and current statuses.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer ${getCardHoverStyle(room.status)}`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-zinc-900">
                          Room {room.id}
                        </h3>
                        <p className="text-zinc-500 text-sm font-medium mt-0.5">
                          {room.type}
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold ${getStatusStyles(
                          room.status
                        )}`}
                      >
                        {getStatusText(room.status)}
                      </span>
                    </div>
                    <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between">
                      <p className="text-zinc-900 font-bold text-lg">
                        ₹{room.price.toLocaleString("en-IN")}
                        <span className="text-xs text-zinc-500 font-medium"> / night</span>
                      </p>
                      <div className="w-8 h-8 rounded-full bg-zinc-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm p-8 mt-8 overflow-x-auto">
                <h3 className="text-xl font-bold tracking-tight text-zinc-900 mb-4">
                  Room Directory
                </h3>

                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-zinc-100/50 text-sm font-semibold">
                      <th className="p-3">Room</th>
                      <th className="p-3">Type</th>
                      <th className="p-3">Floor</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Guest</th>
                    </tr>
                  </thead>

                  <tbody>
                    {rooms.map((room) => (
                      <tr key={room.id} className="border-b border-zinc-200 hover:bg-zinc-50">
                        <td className="p-3 font-semibold">{room.id}</td>
                        <td className="p-3">{room.type}</td>
                        <td className="p-3">{room.floor}</td>
                        <td className="p-3">₹{room.price.toLocaleString("en-IN")}</td>
                        <td className="p-3">
                          <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${getStatusStyles(room.status)}`}>
                            {getStatusText(room.status)}
                          </span>
                        </td>
                        <td className="p-3 text-sm text-zinc-600">{room.guest?.name || "N/A"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* GUESTS */}
          {page === "guests" && (
            <div className="animate-in fade-in duration-300">
              <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
                  Register Guest
                </h2>
                <p className="text-zinc-500 text-sm mt-1">
                  Add a new guest to the directory.
                </p>
              </div>

              <div className="bg-white p-6 md:p-8 rounded-3xl border border-zinc-200 shadow-sm max-w-lg">
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                      Guest Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. John Doe"
                      className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
                    />
                  </div>

                  <button className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-3.5 rounded-xl font-semibold shadow-md shadow-blue-600/20 transition-all duration-200 mt-2">
                    Complete Registration
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* PLACEHOLDER FOR OTHERS */}
          {(page === "bookings" || page === "billing") && (
            <div className="animate-in fade-in duration-300">
               <div className="mb-8">
                 <h2 className="text-3xl font-bold tracking-tight text-zinc-900 capitalize">
                   {page}
                 </h2>
                 <p className="text-zinc-500 text-sm mt-1">
                   This module is currently under development.
                 </p>
               </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}