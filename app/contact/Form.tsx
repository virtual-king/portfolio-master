"use client";
import { useState } from "react";
import { identity } from "../portfolio";
import { track } from "@/components/Tracker";
export default function Form() {
  const [count, setCount] = useState(0),
    [ready, setReady] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const body =
          data.get("message") +
          "\n\n" +
          data.get("name") +
          "\n" +
          data.get("email");
        setReady(true);
        track("contact_form_submit", "email_draft");
        window.location.href =
          "mailto:" +
          identity.email +
          "?subject=" +
          encodeURIComponent(String(data.get("subject"))) +
          "&body=" +
          encodeURIComponent(body);
      }}
    >
      <h2>Draft an email</h2>
      <p>
        All fields are required. Review and send the draft in your email app.
      </p>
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
      <button className="btn">Open email app ↗</button>
      <p role="status">
        {ready
          ? "If no draft opened, copy your message and email " +
            identity.email +
            " directly."
          : ""}
      </p>
    </form>
  );
}
