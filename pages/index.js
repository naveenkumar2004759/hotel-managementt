import { useRouter } from "next/router";
import { useState } from "react";

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      router.push("/hotel");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Left Image Section */}
      <div 
        className="hidden lg:flex lg:w-1/2 bg-cover bg-center relative"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1920&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-900/20 to-black/30"></div>
        <div className="relative z-10 flex flex-col justify-end p-16 text-white w-full h-full">
          <div className="mb-auto mt-8">
            <span className="flex items-center gap-3 text-2xl font-bold tracking-tight">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-blue-700 text-xl">G</span>
              </div>
              Grand Java Hotel
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Elevate your <br />hospitality.
          </h2>
          <p className="text-lg text-blue-100 max-w-lg font-medium">
            The complete Property Management System designed for world-class hotel operations and seamless guest experiences.
          </p>
        </div>
      </div>

      {/* Right Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 bg-zinc-50 lg:bg-white relative">
        <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-3xl shadow-xl lg:shadow-none lg:p-0">
          
          <div className="lg:hidden mb-8 flex justify-center">
             <span className="flex items-center gap-3 text-2xl font-bold tracking-tight text-blue-700">
               <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center">
                 <span className="text-white text-xl">G</span>
               </div>
               Grand Java
             </span>
          </div>

          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">
            Welcome back
          </h1>
          <p className="text-zinc-500 mt-2 mb-8 text-sm">
            Please enter your details to access the dashboard.
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                Username
              </label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-semibold text-zinc-700">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-zinc-300 text-blue-600 focus:ring-blue-600" />
                <span className="text-zinc-600 font-medium">Remember me</span>
              </label>
              <a href="#" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                Forgot password?
              </a>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-3.5 rounded-xl font-semibold shadow-md shadow-blue-600/20 transition-all duration-200"
            >
              Sign In
            </button>
          </form>
          
          <p className="mt-8 text-center text-sm text-zinc-500">
            Don't have an account?{" "}
            <a href="/contact" className="text-blue-600 font-semibold hover:underline">
              Contact Admin
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}