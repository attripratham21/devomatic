"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { firebaseConfigured, getFirebaseDb } from "@/lib/firebase";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("website") || "").trim()) return;
    if (!firebaseConfigured) {
      setStatus("error");
      setMessage("The enquiry form is not connected yet. Please email contact@devomatic.in or use WhatsApp.");
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      await addDoc(collection(getFirebaseDb(), "enquiries"), {
        name: String(data.get("name") || "").trim(),
        email: String(data.get("email") || "").trim(),
        company: String(data.get("company") || "").trim(),
        service: String(data.get("service") || "").trim(),
        details: String(data.get("message") || "").trim(),
        source: "devomatic-website",
        status: "new",
        createdAt: serverTimestamp(),
      });
      form.reset();
      setStatus("success");
      setMessage("Your enquiry has been submitted. Devomatic will review it and get back to you.");
    } catch {
      setStatus("error");
      setMessage("We couldn't submit your enquiry. Please email contact@devomatic.in or try WhatsApp.");
    }
  }

  return <form onSubmit={submit}>
    <label>Your name<input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Full name" /></label>
    <label>Business email<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" /></label>
    <label>Company<input name="company" maxLength={120} autoComplete="organization" placeholder="Company name" /></label>
    <label>What do you need?<select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Custom software development</option><option>AI & automation</option><option>Digital Workspace</option><option>Website development</option><option>CRM development</option><option>Healthcare software</option><option>Other</option></select></label>
    <label>Tell us a little about the project<textarea name="message" rows={4} required minLength={10} maxLength={5000} placeholder="What are you trying to improve, build or automate?" /></label>
    <label className="contact-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <button className="button button-dark" type="submit" disabled={status === "sending"}>{status === "sending" ? <><LoaderCircle size={16} className="spin"/> Sending…</> : <>Submit enquiry <ArrowUpRight size={16}/></>}</button>
    {message && <p role="status" aria-live="polite" className={`form-feedback ${status}`}>{status === "success" && <CheckCircle2 size={17}/>} {message}</p>}
    <small>Your details are used only to respond to this enquiry. Read our <a href="/privacy">Privacy Policy</a>.</small>
  </form>;
}
