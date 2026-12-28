"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import {
  buildComposeLinks,
  ComposeLinks,
  openGmailComposeTab,
} from "@/lib/mail";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [composeState, setComposeState] = useState<
    (ComposeLinks & { popupBlocked: boolean }) | null
  >(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    const links = buildComposeLinks({
      subject: `Portfolio Updates Request from ${trimmed}`,
      body: [
        "Please keep me in the loop on your latest engineering, AI, and security releases.",
        "",
        "--",
        `Subscriber Email: ${trimmed}`,
      ].join("\n"),
    });

    const popupBlocked = openGmailComposeTab(links.gmailUrl);
    setComposeState({ ...links, popupBlocked });
    if (!popupBlocked) {
      setEmail("");
    }
  };

  return (
    <>
      {composeState ? (
        <div
          className="form__reply subscription-ok is-visible"
          role="status"
          aria-live="polite"
          style={{ position: "static", marginBottom: "1.4rem", opacity: 1 }}
        >
          <span
            className="reply__text"
            style={{ display: "block", marginBottom: "0.8rem" }}
          >
            {composeState.popupBlocked
              ? `Popup blocked. Use Open in Gmail below to message ${PROFILE.email}.`
              : `Gmail compose opened for ${PROFILE.email}.`}
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem" }}>
            <a
              className="btn btn-small btn-opposite"
              href={composeState.gmailUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>Open in Gmail</span>
              <i className="ph ph-arrow-up-right" />
            </a>
            <a
              className="btn btn-small btn-outline"
              href={composeState.mailtoUrl}
            >
              <span>Mail App</span>
            </a>
          </div>
        </div>
      ) : null}
      <form className="form notify-form form-light" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          className="btn btn-form btn-absolute-right btn-muted slide-right-up anim-no-delay"
          type="submit"
          aria-label="Send updates inquiry via Gmail"
        >
          <i className="ph ph-arrow-up-right" />
        </button>
      </form>
    </>
  );
}
