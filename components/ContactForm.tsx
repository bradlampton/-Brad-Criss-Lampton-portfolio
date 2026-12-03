"use client";
import { useState } from "react";
import { Mail } from "lucide-react";

const field = "w-full rounded bg-slate-800 p-3";

export default function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) {
        form.reset();
        setStatus("Thanks, your message was sent.");
      } else if (res.status === 503 && email) {
        window.location.href = `mailto:${email}?subject=${encodeURIComponent("Portfolio message from " + data.name)}&body=${encodeURIComponent(data.message + "\n\n" + data.email)}`;
        setStatus("Opening your email app.");
      } else {
        setStatus("Your message could not be sent. Please try again later.");
      }
    } catch {
      setStatus("Network error. Please try again.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-8">
      <input name="name" required maxLength={100} aria-label="Name" placeholder="Name" className={field} />
      <input name="email" type="email" required maxLength={200} aria-label="Email" placeholder="Email" className={field} />
      <textarea name="message" required maxLength={5000} aria-label="Message" placeholder="Message" className={`${field} h-32`} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 p-3 font-medium hover:bg-blue-500 disabled:opacity-50">
        <Mail className="h-4 w-4" /> {busy ? "Sending..." : "Send Message"}
      </button>
      <p role="status" className="text-center text-slate-300">{status}</p>
    </form>
  );
}
