"use client";

import { useState } from "react";

function encodeBase64Url(bytes: Uint8Array) {
  let binary = "";

  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export default function VapidGenerator() {
  const [publicKey, setPublicKey] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateKeys() {
    setLoading(true);

    try {
      const keyPair = await crypto.subtle.generateKey(
        {
          name: "ECDSA",
          namedCurve: "P-256",
        },
        true,
        ["sign", "verify"]
      );

      const jwk = await crypto.subtle.exportKey(
        "jwk",
        keyPair.privateKey
      );

      if (!jwk.x || !jwk.y || !jwk.d) {
        throw new Error("Key generation failed.");
      }

      const decode = (value: string) => {
        const normalized = value
          .replace(/-/g, "+")
          .replace(/_/g, "/");

        const padded =
          normalized + "=".repeat((4 - normalized.length % 4) % 4);

        return Uint8Array.from(
          atob(padded),
          (char) => char.charCodeAt(0)
        );
      };

      const publicBytes = new Uint8Array([
        4,
        ...decode(jwk.x),
        ...decode(jwk.y),
      ]);

      setPublicKey(encodeBase64Url(publicBytes));
      setPrivateKey(encodeBase64Url(decode(jwk.d)));
    } catch (error) {
      alert("Key generation failed. Please try again.");
      console.error(error);
    }

    setLoading(false);
  }

  async function copy(value: string) {
    await navigator.clipboard.writeText(value);
    alert("Copied successfully!");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-black">
          EXAMHUB VAPID Generator
        </h1>

        <p className="mt-3 text-slate-400">
          Generate the cryptographic keys required for
          secure browser push notifications.
        </p>

        <button
          onClick={generateKeys}
          disabled={loading || !!publicKey}
          className="mt-8 w-full rounded-xl bg-purple-600 p-4 font-bold disabled:opacity-50"
        >
          {loading
            ? "Generating..."
            : publicKey
              ? "Keys Generated"
              : "Generate Secure Keys"}
        </button>

        {publicKey && (
          <div className="mt-8 space-y-6">
            <div>
              <h2 className="mb-2 font-bold">
                Public Key
              </h2>

              <textarea
                readOnly
                value={publicKey}
                className="w-full rounded-xl bg-slate-800 p-3 text-xs"
              />

              <button
                onClick={() => copy(publicKey)}
                className="mt-2 rounded-lg bg-green-700 px-4 py-2"
              >
                Copy Public Key
              </button>
            </div>

            <div>
              <h2 className="mb-2 font-bold">
                Private Key
              </h2>

              <textarea
                readOnly
                value={privateKey}
                className="w-full rounded-xl bg-slate-800 p-3 text-xs"
              />

              <button
                onClick={() => copy(privateKey)}
                className="mt-2 rounded-lg bg-red-700 px-4 py-2"
              >
                Copy Private Key
              </button>
            </div>

            <p className="text-sm text-amber-300">
              Keep your private key secret. Never publish
              it or add it to GitHub.
            </p>
          </div>
        )}
      </div>
    </main>
  );
          }
