import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function Hotel() {

  const router = useRouter();

  const [page, setPage] = useState("dashboard");

  useEffect(() => {

    const loggedIn = localStorage.getItem("isLoggedIn");

    if (!loggedIn) {
      router.push("/");
    }

  }, []);

  const logout = () => {

    localStorage.removeItem("isLoggedIn");

    router.push("/");
  };

  const rooms = [
    { no: 101, type: "Deluxe", status: "Available" },
    { no: 102, type: "Suite", status: "Occupied" },
    { no: 103, type: "Standard", status: "Reserved" },
    { no: 104, type: "Deluxe", status: "Maintenance" },
    { no: 105, type: "Suite", status: "Available" },
    { no: 106, type: "Standard", status: "Occupied" },
  ];

  const statusColor = (status) => {
    switch (status) {
      case "Available":
        return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20";
      case "Occupied":
        return "bg-blue-50 text-blue-700 ring-1 ring-blue-700/10";
      case "Reserved":
        return "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20";
      case "Maintenance":
        return "bg-red-50 text-red-700 ring-1 ring-red-600/10";
      default:
        return "bg-zinc-50 text-zinc-700 ring-1 ring-zinc-500/20";
    }
  };

  const navItems = ["dashboard", "rooms", "guests", "bookings", "billing"];

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 flex flex-col">
      {/* TOPBAR */}
      <nav className="sticky top-0 z-40 bg-white border-b border-zinc-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center shadow-sm">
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

        <button
          onClick={logout}
          className="text-sm font-medium text-zinc-500 hover:text-red-600 transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Sign out
        </button>
      </nav>

      <div className="flex flex-1 max-w-[1600px] w-full mx-auto">
        {/* SIDEBAR */}
        <aside className="w-64 flex-shrink-0 border-r border-zinc-200 bg-white/50 min-h-[calc(100vh-73px)] p-4 hidden md:block">
          <div className="space-y-1 mt-2">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setPage(item)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all capitalize ${
                  page === item
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900"
                }`}
              >
                {item}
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

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between h-32">
                  <p className="text-zinc-500 font-medium text-sm">Total Rooms</p>
                  <h3 className="text-3xl font-bold text-zinc-900">20</h3>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between h-32">
                  <p className="text-zinc-500 font-medium text-sm">Occupied</p>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-3xl font-bold text-blue-700">5</h3>
                    <span className="text-sm font-medium text-zinc-400">/ 20</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between h-32">
                  <p className="text-zinc-500 font-medium text-sm">Available</p>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-3xl font-bold text-emerald-600">15</h3>
                    <span className="text-sm font-medium text-zinc-400">/ 20</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between h-32">
                  <p className="text-zinc-500 font-medium text-sm">Est. Revenue</p>
                  <h3 className="text-3xl font-bold text-zinc-900">₹25k</h3>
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
                    key={room.no}
                    className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-zinc-900">
                          {room.no}
                        </h3>
                        <p className="text-zinc-500 text-sm font-medium">
                          {room.type}
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold ${statusColor(
                          room.status
                        )}`}
                      >
                        {room.status}
                      </span>
                    </div>
                  </div>
                ))}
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