"use client";
import { useState } from "react";
import { identity } from "../portfolio";
import { track } from "@/components/Tracker";
export default function Form() {
  const [count, setCount] = useState(0),
    [status, setStatus] = useState<
      "idle" | "pending" | "sent" | "invalid" | "failed" | "limited"
    >("idle");
  const pending = status === "pending";
  return (
    <form
      method="post"
      action="/api/contact"
      aria-busy={pending}
      onChange={() => {
        if (!pending) setStatus("idle");
      }}
      onSubmit={async (e) => {
        e.preventDefault();
        if (pending) return;
        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form));
        setStatus("pending");
        try {
          const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          if (!response.ok || (await response.json()).sent !== true) {
            setStatus(
              response.status === 429
                ? "limited"
                : response.status === 400
                  ? "invalid"
                  : "failed",
            );
            return;
          }
          form.reset();
          setCount(0);
          setStatus("sent");
          track("contact_form_submit");
        } catch {
          setStatus("failed");
        }
      }}
    >
      <h2>Send a message</h2>
      <p>
        All fields are required. FormSubmit forwards your message to my inbox.
      </p>
      <input hidden name="website" autoComplete="off" tabIndex={-1} />
      <fieldset disabled={pending} className="w-full">
        <label>
          Name
          <input autoComplete="name" name="name" maxLength={80} required />
        </label>
        <label>
          Email
          <input
            autoComplete="email"
            type="email"
            name="email"
            maxLength={120}
            required
          />
        </label>
        <label>
          Subject
          <input name="subject" maxLength={120} required />
        </label>
        <label>
          Message
          <textarea
            name="message"
            maxLength={500}
            rows={5}
            required
            onChange={(e) => setCount(e.target.value.length)}
          />
        </label>
        <p>{count}/500 characters</p>
      </fieldset>
      <button type="submit" disabled={pending} className="btn">
        {pending ? "Sending…" : "Send message"}
      </button>
      <div role="status" aria-live="polite">
        {status === "sent" && (
          <p>Thank you. Your message was accepted for delivery.</p>
        )}
        {status === "limited" && (
          <p>Please wait 15 seconds before trying again.</p>
        )}
        {status === "invalid" && (
          <p>Check your email address and fill in all fields.</p>
        )}
        {status === "failed" && (
          <p>
            Delivery could not be confirmed. Please email{" "}
            <a href={"mailto:" + identity.email}>{identity.email}</a> directly.
          </p>
        )}
      </div>
    </form>
  );
}
