"use client";

import { useMemo, useState } from "react";

type FormState = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState<string>("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Repair",
    details: "",
  });

  const isValid = useMemo(() => {
    const okName = form.name.trim().length >= 2;
    const okDetails = form.details.trim().length >= 10;
    const okPhoneOrEmail = form.phone.trim().length >= 7 || form.email.trim().includes("@");
    return okName && okDetails && okPhoneOrEmail;
  }, [form]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid || state === "sending") return;

    setState("sending");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Request failed");

      setState("sent");
      setMessage("Thanks. We received your request and will contact you soon.");
      setForm({ name: "", phone: "", email: "", service: "Repair", details: "" });
    } catch (err: any) {
      setState("error");
      setMessage(err?.message || "Something went wrong. Try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200/70 bg-white/70 backdrop-blur-md p-6 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-700">Name</span>
          <input
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-slate-900/15"
            placeholder="John Smith"
            autoComplete="name"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-700">Phone</span>
          <input
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-slate-900/15"
            placeholder="(312) 000-0000"
            autoComplete="tel"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-700">Email</span>
          <input
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-slate-900/15"
            placeholder="you@email.com"
            autoComplete="email"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-700">Service</span>
          <select
            value={form.service}
            onChange={(e) => setForm((p) => ({ ...p, service: e.target.value }))}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-slate-900/15"
          >
            <option>Repair</option>
            <option>Installation</option>
            <option>Maintenance</option>
            <option>Air quality</option>
            <option>Commercial</option>
          </select>
        </label>
      </div>

      <label className="mt-4 grid gap-2">
        <span className="text-sm font-medium text-slate-700">Details</span>
        <textarea
          value={form.details}
          onChange={(e) => setForm((p) => ({ ...p, details: e.target.value }))}
          className="min-h-[120px] rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-slate-900/15"
          placeholder="Tell us about the issue, address area, preferred time..."
        />
      </label>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-slate-600">
          {state === "idle" ? "We reply fast during business hours." : null}
          {state === "sending" ? "Sending..." : null}
          {state === "sent" ? message : null}
          {state === "error" ? message : null}
        </div>

        <button
          type="submit"
          disabled={!isValid || state === "sending"}
          className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
        >
          Send request
        </button>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Tip: add real phone/email later. This form currently sends to server log.
      </p>
    </form>
  );
}
