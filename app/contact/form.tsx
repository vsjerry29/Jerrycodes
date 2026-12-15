"use client";

import { useRef, useState, type FormEvent } from "react";
import { Arrow } from "../components/controls";

export function EnquiryForm() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const busy = useRef(false);
  const attempt = useRef<{ id: string; payload: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const payload = JSON.stringify(fields);
    if (attempt.current?.payload !== payload) attempt.current = { id: crypto.randomUUID(), payload };
    busy.current = true;
    setPending(true);
    setStatus("");
    try {
      const result = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, id: attempt.current.id }),
      });
      const data = await result.json();
      setStatus(data.message);
      if (result.ok) {
        form.reset();
        attempt.current = null;
      }
    } catch {
      setStatus("We couldn’t send your enquiry. Please try again.");
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return <form id="enquiry-form" className="enquiry-form" onSubmit={submit} aria-busy={pending} tabIndex={-1}>
    <label> Name <input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
    <label> Email <input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
    <label> Phone (optional) <input name="phone" type="tel" autoComplete="tel" maxLength={35} /></label>
    <label> Project description <textarea name="description" required minLength={20} maxLength={2500} rows={5} /></label>
    <div hidden><label>Company website<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
    <button className="text-control enquiry-submit" disabled={pending} type="submit"><span className="link-label">{pending ? "Sending…" : "Send enquiry"}</span><Arrow direction="right" /></button>
    <p className="enquiry-status" role="status">{status}</p>
  </form>;
}
