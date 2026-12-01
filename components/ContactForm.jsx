"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const accessKey = String(data.get("access_key") || "");

    // Honeypot: silently ignore obvious bots.
    if (data.get("botcheck")) return;

    // No Web3Forms key configured yet: fall back to the visitor's mail app.
    if (!accessKey || /YOUR_ACCESS_KEY/.test(accessKey)) {
      const body = [
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        `Organization: ${data.get("organization") || "-"}`,
        `Topic: ${data.get("topic") || "-"}`,
        "",
        data.get("message"),
      ].join("\n");

      location.href =
        "mailto:sdmn.ahmd@gmail.com?subject=" +
        encodeURIComponent(`Message from ${data.get("name")}`) +
        "&body=" +
        encodeURIComponent(body);
      setStatus("Opening your email app...");
      return;
    }

    setSending(true);
    setStatus("");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const result = await response.json();

      if (!result.success) throw new Error("Send failed");
      setSent(true);
    } catch {
      setSending(false);
      setStatus(
        "Something went wrong. Please email me at sdmn.ahmd@gmail.com."
      );
    }
  }

  if (sent) {
    return (
      <div id="thanks">
        <span className="mono">(Sent)</span>
        <p className="big" style={{ marginTop: 12 }}>
          Thank you. I&apos;ll get back to you by email soon.
        </p>
      </div>
    );
  }

  return (
    <form
      id="cf"
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmit={handleSubmit}
    >
      <input
        type="hidden"
        name="access_key"
        value="YOUR_ACCESS_KEY_HERE"
      />
      <input
        type="hidden"
        name="subject"
        value="New message from my portfolio website"
      />
      <input
        type="hidden"
        name="from_name"
        value="Portfolio website"
      />
      <input
        type="checkbox"
        name="botcheck"
        className="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="f">
        <label className="mono" htmlFor="n">
          01 / Your name
        </label>
        <input
          id="n"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Jane Doe"
        />
      </div>
      <div className="f">
        <label className="mono" htmlFor="e">
          02 / Email
        </label>
        <input
          id="e"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="jane@company.com"
        />
      </div>
      <div className="f">
        <label className="mono" htmlFor="o">
          03 / Organization (optional)
        </label>
        <input
          id="o"
          name="organization"
          type="text"
          autoComplete="organization"
          placeholder="Where do you work?"
        />
      </div>
      <fieldset className="f">
        <legend className="mono">04 / What do you need? (optional)</legend>
        <div className="chips">
          {[
            "Website",
            "Mobile app",
            "UI / UX",
            "IT & security",
            "Job opportunity",
            "Something else",
          ].map((topic) => (
            <label className="chip" key={topic}>
              <input type="radio" name="topic" value={topic} />
              <span>{topic}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="f">
        <label className="mono" htmlFor="m">
          05 / Message
        </label>
        <textarea
          id="m"
          name="message"
          rows={5}
          required
          placeholder="Tell me about your project or role"
        />
      </div>
      <button className="pill solid" data-mag type="submit" disabled={sending}>
        {sending ? "Sending..." : "Send message \u2192"}
      </button>
      <p
        className="mono"
        id="fs"
        role="status"
        aria-live="polite"
        style={{ marginTop: 20 }}
      >
        {status}
      </p>
    </form>
  );
}
