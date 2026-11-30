"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  Send,
  Users,
  CheckCircle2,
  XCircle,
  Clock3,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { supabase } from "../../../lib/supabase";

type NotificationLog = {
  id: string;
  title: string;
  body: string;
  sent_count: number;
  failed_count: number;
  created_at: string;
};

export default function AdminNotificationsPage() {
  const router = useRouter();

  const [token, setToken] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("/");

  const [devices, setDevices] = useState(0);
  const [history, setHistory] = useState<NotificationLog[]>([]);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [notice, setNotice] = useState("");
  const [isError, setIsError] = useState(false);

  async function loadDashboard(accessToken: string) {
    const response = await fetch(
      "/api/admin/notifications",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      }
    );

    const result = await response.json();

    if (response.status === 401) {
      await supabase.auth.signOut();
      router.replace("/login");
      return;
    }

    if (!response.ok) {
      throw new Error(
        result.error || "Could not load dashboard."
      );
    }

    setDevices(result.devices || 0);
    setHistory(result.history || []);
  }

  useEffect(() => {
    async function initialize() {
      const { data } = await supabase.auth.getSession();

      const session = data.session;

      if (!session) {
        router.replace("/login");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .single();

      if (!profile || profile.role !== "admin") {
        router.replace("/");
        return;
      }

      setToken(session.access_token);

      try {
        await loadDashboard(session.access_token);
      } catch (error) {
        setNotice(
          error instanceof Error
            ? error.message
            : "Dashboard loading failed."
        );
        setIsError(true);
      } finally {
        setLoading(false);
      }
    }

    initialize();
  }, [router]);

  async function sendNotification(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setBusy(true);
    setNotice("");
    setIsError(false);

    try {
      const response = await fetch(
        "/api/admin/notifications",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            message,
            url,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Notification failed."
        );
      }

      setNotice(
        `Notification processed successfully: ${result.sent} sent, ${result.failed} failed, from ${result.total} registered devices.`
      );

      setTitle("");
      setMessage("");

      await loadDashboard(token);

    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );

      setIsError(true);

    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f6ff] text-purple-700">
        <Loader2 className="animate-spin" />
        <span className="ml-3 text-sm font-semibold">
          Loading EXAMHUB Admin...
        </span>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f6ff] text-[#211a35]">

      <header className="sticky top-0 z-20 border-b border-purple-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-700 text-white">
              <BookOpen />
            </div>

            <div>
              <p className="font-black tracking-tight">
                EXAM<span className="text-purple-700">HUB</span>
              </p>
              <p className="text-xs text-gray-500">
                Administrator console
              </p>
            </div>
          </div>

          <button
            onClick={signOut}
            className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm font-bold text-gray-600"
          >
            <LogOut size={16} />
            Sign out
          </button>

        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">

        <div className="mb-8">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-800">
            <ShieldCheck size={14} />
            SECURE ADMIN ACCESS
          </div>

          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage EXAMHUB notifications and student communication.
          </p>
        </div>

        {notice && (
          <div
            role="status"
            className={`mb-6 rounded-2xl border px-4 py-3 text-sm font-medium ${
              isError
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-green-200 bg-green-50 text-green-800"
            }`}
          >
            {notice}
          </div>
        )}

        <section className="mb-7 grid gap-4 sm:grid-cols-2">

          <div className="rounded-3xl border border-purple-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-500">
                Registered devices
              </p>
              <Users className="text-purple-700" />
            </div>

            <p className="mt-3 text-4xl font-black">
              {devices}
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Devices with notifications enabled
            </p>
          </div>

          <div className="rounded-3xl border border-purple-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-500">
                Recent campaigns
              </p>
              <Bell className="text-purple-700" />
            </div>

            <p className="mt-3 text-4xl font-black">
              {history.length}
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Recent notification records
            </p>
          </div>

        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">

          <form
            onSubmit={sendNotification}
            className="rounded-3xl border border-purple-100 bg-white p-5 shadow-sm sm:p-7"
          >

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                <Send />
              </div>

              <div>
                <h2 className="text-xl font-black">
                  Send notification
                </h2>

                <p className="text-xs text-gray-500">
                  Broadcast to all registered devices
                </p>
              </div>
            </div>

            <label className="mb-2 block text-sm font-bold">
              Notification title
            </label>

            <input
              required
              maxLength={60}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Your daily study challenge"
              className="mb-4 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-purple-500"
            />

            <label className="mb-2 block text-sm font-bold">
              Message
            </label>

            <textarea
              required
              maxLength={180}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write an announcement for students..."
              className="mb-4 w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-purple-500"
            />

            <label className="mb-2 block text-sm font-bold">
              EXAMHUB destination
            </label>

            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="/"
              className="mb-5 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-purple-500"
            />

            <div className="mb-5 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
              Only devices that have enabled notifications can receive this broadcast.
            </div>

            <button
              disabled={busy || devices === 0}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-4 text-sm font-black text-white shadow-lg shadow-purple-200 transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <Send size={18} />
              )}

              {busy
                ? "Sending notifications..."
                : "Send to all registered devices"}
            </button>

          </form>

          <section className="rounded-3xl border border-purple-100 bg-white p-5 shadow-sm sm:p-7">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black">
                  Notification history
                </h2>

                <p className="text-xs text-gray-500">
                  Recent broadcasts
                </p>
              </div>

              <button
                onClick={() =>
                  loadDashboard(token).catch((error) => {
                    setNotice(error.message);
                    setIsError(true);
                  })
                }
                className="rounded-xl border border-gray-200 p-2 text-gray-500"
                aria-label="Refresh history"
              >
                <RefreshCw size={17} />
              </button>
            </div>

            {history.length === 0 ? (
              <div className="rounded-2xl bg-gray-50 px-4 py-10 text-center">
                <Clock3 className="mx-auto mb-3 text-gray-400" />

                <p className="text-sm font-bold">
                  No notifications sent yet
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Your broadcast history will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {history.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-gray-100 p-4"
                  >
                    <p className="font-bold">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {item.body}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-3 text-xs">

                      <span className="flex items-center gap-1 text-green-700">
                        <CheckCircle2 size={14} />
                        {item.sent_count} sent
                      </span>

                      <span className="flex items-center gap-1 text-red-600">
                        <XCircle size={14} />
                        {item.failed_count} failed
                      </span>

                      <span className="text-gray-400">
                        {new Date(item.created_at).toLocaleString()}
                      </span>

                    </div>
                  </article>
                ))}
              </div>
            )}

          </section>

        </section>

        <footer className="py-8 text-center text-xs text-gray-400">
          Created by Ayanfe Innovation Labs Limited.
        </footer>

      </div>
    </main>
  );
      }
