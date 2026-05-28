export default function Guests() {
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
  );
}