"use client";

import React, { useState } from "react";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <>
      {submitted ? (
        <div
          className="form__reply subscription-ok"
          style={{ display: "block" }}
        >
          <span className="reply__text">
            Subscribed. I will share major releases here.
          </span>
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
          aria-label="Subscribe"
        >
          <i className="ph ph-arrow-up-right" />
        </button>
      </form>
    </>
  );
}
