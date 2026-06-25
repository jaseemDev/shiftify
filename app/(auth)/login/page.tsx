"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false, // we handle redirect manually
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password");
      return;
    }

    // Redirect to dashboard after successful login
    router.push("/dashboard");
    router.refresh(); // refreshes server components with new session
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm p-8">
        <div className="flex flex-row items-center gap-4 mb-8">
          <Image
            className=""
            src="/logoo.png"
            alt="Shiftify logo"
            width={48}
            height={48}
            priority
          />
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              Shiftify
            </h1>
            <p className="text-sm text-gray-500">Sign in to your account</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="you@company.ae"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Any password works in mock mode"
              required
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white rounded-lg py-2 text-sm
                       font-medium hover:bg-blue-700 disabled:opacity-50
                       disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        {/* Dev helper — quick login buttons */}
        <div className="mt-6 pt-6 border-t border-gray-100">
          <p className="text-xs text-gray-400 mb-3">Quick login (dev only)</p>
          <div className="flex gap-2">
            <button
              onClick={() => {
                setEmail("aisha@company.ae");
                setPassword("any");
              }}
              className="text-xs px-3 py-1.5 bg-purple-50 text-purple-700
                         rounded-md hover:bg-purple-100 transition-colors"
            >
              Login as Admin
            </button>
            <button
              onClick={() => {
                setEmail("ravi@company.ae");
                setPassword("any");
              }}
              className="text-xs px-3 py-1.5 bg-gray-50 text-gray-700
                         rounded-md hover:bg-gray-100 transition-colors"
            >
              Login as User
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
