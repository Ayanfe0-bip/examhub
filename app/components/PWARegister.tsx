"use client";

import { useEffect, useState } from "react";
import { Download, Smartphone, X } from "lucide-react";

interface InstallPromptEvent extends Event {
prompt: () => Promise<void>;
userChoice: Promise<{
outcome: "accepted" | "dismissed";
platform: string;
}>;
}

export default function PWARegister() {
const [installPrompt, setInstallPrompt] =
useState<InstallPromptEvent | null>(null);

const [installed, setInstalled] = useState(false);
const [showHelp, setShowHelp] = useState(false);

useEffect(() => {
if ("serviceWorker" in navigator) {
navigator.serviceWorker
.register("/sw.js")
.catch((error) => {
console.error("EXAMHUB service worker error:", error);
});
}

const isStandalone =
  window.matchMedia("(display-mode: standalone)").matches ||
  (window.navigator as Navigator & { standalone?: boolean })
    .standalone === true;

if (isStandalone) {
  setInstalled(true);
}

const handleInstallPrompt = (event: Event) => {
  event.preventDefault();

  setInstallPrompt(event as InstallPromptEvent);
};

const handleInstalled = () => {
  setInstalled(true);
  setInstallPrompt(null);
};

window.addEventListener(
  "beforeinstallprompt",
  handleInstallPrompt
);

window.addEventListener(
  "appinstalled",
  handleInstalled
);

return () => {
  window.removeEventListener(
    "beforeinstallprompt",
    handleInstallPrompt
  );

  window.removeEventListener(
    "appinstalled",
    handleInstalled
  );
};

}, []);

const installApp = async () => {
if (!installPrompt) {
setShowHelp(true);
return;
}

await installPrompt.prompt();

const choice = await installPrompt.userChoice;

if (choice.outcome === "accepted") {
  setInstalled(true);
}

setInstallPrompt(null);

};

if (installed) return null;

return (
<>
<button
onClick={installApp}
className="fixed bottom-5 right-5 z-[100] flex items-center gap-2 rounded-full bg-purple-700 px-5 py-4 text-sm font-bold text-white shadow-2xl shadow-purple-900/30 transition hover:bg-purple-800"
aria-label="Install EXAMHUB"
>
{installPrompt ? (
<Download size={19} />
) : (
<Smartphone size={19} />
)}

    Install EXAMHUB
  </button>

  {showHelp && (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-5">
      <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
        <button
          onClick={() => setShowHelp(false)}
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
          <Smartphone size={28} />
        </div>

        <h2 className="text-xl font-black text-gray-900">
          Install EXAMHUB
        </h2>

        <p className="mt-3 text-sm leading-7 text-gray-600">
          To install EXAMHUB on your Android phone:
        </p>

        <ol className="mt-3 list-inside list-decimal space-y-3 text-sm leading-6 text-gray-700">
          <li>Open this website in Google Chrome.</li>
          <li>Tap the three dots at the top right.</li>
          <li>Select "Install app" or "Add to Home screen" if available.</li>
          <li>Follow the instructions to complete installation.</li>
        </ol>

        <button
          onClick={() => setShowHelp(false)}
          className="mt-6 w-full rounded-xl bg-purple-700 py-3 font-bold text-white"
        >
          Got it
        </button>
      </div>
    </div>
  )}
</>

);
}
