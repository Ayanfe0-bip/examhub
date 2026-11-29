"use client";

import { useState } from "react";
import { Bell, CheckCircle2, Loader2 } from "lucide-react";

function urlBase64ToUint8Array(value: string): Uint8Array {
  const padding = "=".repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding)
    .replace(/-/g, "+")
    .replace(/_/g, "/");
  const raw = window.atob(base64);

  return Uint8Array.from(
    [...raw].map((char) => char.charCodeAt(0))
  );
}

export default function PushNotifications() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function enableNotifications() {
    setBusy(true);
    setMessage("");
    setSuccess(false);

    try {
      if (
        !("Notification" in window) ||
        !("serviceWorker" in navigator)
      ) {
        throw new Error("Push notifications are not supported by this browser.");
      }

      const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;

      if (!publicKey) {
        throw new Error("Notification setup is incomplete.");
      }

      const permission = await Notification.requestPermission();

      if (permission !== "granted") {
        throw new Error(
          permission === "denied"
            ? "Notifications are blocked. Allow them in browser settings."
            : "Please allow notifications to continue."
        );
      }

      const registration = await navigator.serviceWorker.ready;

      let subscription =
        await registration.pushManager.getSubscription();

      if (!subscription) {
        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey:
            urlBase64ToUint8Array(publicKey) as unknown as BufferSource,
        });
      }

      const response = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ subscription }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Could not register this device."
        );
      }

      setSuccess(true);
      setMessage("Notifications are enabled on this device.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-5 left-5 z-[90] flex max-w-[calc(100vw-2.5rem)] flex-col items-start gap-2">
      <button
        type="button"
        onClick={enableNotifications}
        disabled={busy}
        className="flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-3 text-sm font-bold text-purple-800 shadow-xl transition hover:bg-purple-50 disabled:opacity-60"
      >
        {busy ? (
          <Loader2 size={18} className="animate-spin" />
        ) : success ? (
          <CheckCircle2 size={18} />
        ) : (
          <Bell size={18} />
        )}

        {busy
          ? "Setting up..."
          : success
            ? "Notifications enabled"
            : "Enable notifications"}
      </button>

      {message && (
        <p
          role="status"
          className={`max-w-xs rounded-xl px-3 py-2 text-xs shadow-lg ${
            success
              ? "bg-green-50 text-green-800"
              : "bg-gray-900 text-white"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
