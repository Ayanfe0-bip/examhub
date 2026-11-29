"use client";

import { FormEvent, useState } from "react";

export default function PushTestPage() {
  const [secret, setSecret] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendTest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!secret.trim()) {
      setMessage("Enter your test secret first.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/push/test", {
        method: "POST",
        headers: {
          "x-test-secret": secret,
        },
        cache: "no-store",
      });

      const result = await response.json();

      setMessage(
        result.message || result.error || "Something went wrong."
      );

      if (response.ok) {
        setSecret("");
      }
    } catch {
      setMessage("Could not contact the server. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-7 shadow-2xl">
        <div className="mb-6 text-center">
          <div className="text-4xl mb-3">🎓</div>
          <h1 className="text-2xl font-bold">EXAMHUB</h1>
          <p className="mt-2 text-sm text-slate-400">
            Push Notification Test
          </p>
        </div>

        <form onSubmit={sendTest} className="space-y-4">
          <div>
            <label
              htmlFor="secret"
              className="mb-2 block text-sm text-slate-300"
            >
              Private Test Secret
            </label>

            <input
              id="secret"
              type="password"
              value={secret}
              onChange={(event) => setSecret(event.target.value)}
              placeholder="Enter your test secret"
              autoComplete="off"
              required
              className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none focus:border-purple-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-purple-600 px-4 py-3 font-semibold hover:bg-purple-700 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Test Notification"}
          </button>
        </form>

        {message && (
          <div className="mt-5 rounded-xl bg-slate-800 p-4 text-sm text-center">
            {message}
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-500">
          Temporary private testing page.
        </p>
      </div>
    </main>
  );
}
