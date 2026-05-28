
export default function Home() {

  const handleLogin = () => {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {
      alert("Login Successful!");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1920&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm dark:bg-black/80"></div>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-4 relative z-10">
        <div className="w-full max-w-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl shadow-xl p-8">

          {/* Logo */}
          <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7 text-blue-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 22V12h6v10"
              />
            </svg>
          </div>

          {/* Title */}
          <h1 className="text-2xl font-semibold text-center text-zinc-800 dark:text-white">
            Grand Java Hotel
          </h1>

          <p className="text-sm text-zinc-500 text-center mt-1 mb-8">
            Sign in to Management System
          </p>

          {/* Username */}
          <div className="mb-5">
            <label className="block text-xs font-medium uppercase tracking-wide text-zinc-600 dark:text-zinc-300 mb-2">
              Username
            </label>

            <input
              type="text"
              id="username"
              placeholder="Enter username"
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block text-xs font-medium uppercase tracking-wide text-zinc-600 dark:text-zinc-300 mb-2">
              Password
            </label>

            <input
              type="password"
              id="password"
              placeholder="Enter password"
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {/* Button */}
          <button
            onClick={handleLogin}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-medium py-3 rounded-lg transition duration-200"
          >
            Sign in
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center text-sm text-zinc-500 py-6">
        © 2023 Grand Java Hotel Property Management System. All rights reserved.
      </footer>
      <Inde />
    </div>
  );
}