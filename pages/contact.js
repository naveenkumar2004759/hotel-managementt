import { useState } from "react";
import { useRouter } from "next/router";

export default function ContactAdmin() {
  const router = useRouter();
  const [status, setStatus] = useState("idle"); // idle, submitting, success, error
  const [formError, setFormError] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Request Account Access");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setFormError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to send message.");
      }

      setStatus("success");
    } catch (error) {
      setStatus("idle"); // Go back to idle on error to allow retry
      setFormError(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="flex items-center gap-3 text-3xl font-bold tracking-tight text-zinc-900 mb-6">
          <div className="w-12 h-12 bg-blue-700 rounded-xl flex items-center justify-center shadow-sm">
            <span className="text-white text-2xl">G</span>
          </div>
          Grand Java
        </div>
        <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-900">
          Contact Administrator
        </h2>
        <p className="mt-2 text-center text-sm text-zinc-500 max-w">
          Need access or facing an issue? Send us a message.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-[480px]">
        <div className="bg-white py-8 px-4 shadow-xl shadow-zinc-200/50 sm:rounded-3xl sm:px-10 border border-zinc-100 relative overflow-hidden">
          
          {status === "success" ? (
            <div className="text-center py-8 animate-in fade-in duration-500">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 mb-6">
                <svg className="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-zinc-900">Message Sent!</h3>
              <p className="mt-2 text-sm text-zinc-500 mb-8">
                We've received your request and the admin team will contact you shortly.
              </p>
              <button
                onClick={() => router.push("/")}
                className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-3.5 rounded-xl font-semibold shadow-md shadow-blue-600/20 transition-all duration-200"
              >
                Return to Login
              </button>
            </div>
          ) : (
            <form className="space-y-5 animate-in fade-in duration-300" onSubmit={handleSubmit}>
              {formError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {formError}
                </div>
              )}
              <div>
                <label htmlFor="name" className="block mb-1.5 text-sm font-semibold text-zinc-700">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
                  placeholder="e.g. John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-1.5 text-sm font-semibold text-zinc-700">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block mb-1.5 text-sm font-semibold text-zinc-700">
                  Subject
                </label>
                <select
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200 bg-white appearance-none"
                >
                  <option>Request Account Access</option>
                  <option>Report a System Issue</option>
                  <option>Reset Password Request</option>
                  <option>Other Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block mb-1.5 text-sm font-semibold text-zinc-700">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-zinc-300 rounded-xl px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all duration-200 resize-none"
                  placeholder="Please describe how we can help you..."
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-3.5 rounded-xl font-semibold shadow-md shadow-blue-600/20 transition-all duration-200 flex justify-center items-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed mt-2"
              >
                {status === "submitting" && (
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                {status === "submitting" ? "Sending Request..." : "Send Message"}
              </button>
            </form>
          )}
        </div>

        <div className="mt-8 text-center text-sm text-zinc-500">
          <button 
            onClick={() => router.push("/")} 
            className="inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-900 font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to login
          </button>
        </div>
      </div>
    </div>
  );
}