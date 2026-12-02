"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AnimatedButton from "@/components/animation/AnimatedButton";
import { PROFILE } from "@/data/portfolio";

const contactSchema = z.object({
  Name: z.string().min(2, "Name is required"),
  Company: z.string().optional(),
  "E-mail": z.string().email("Invalid email address"),
  Phone: z.string().optional(),
  Message: z.string().min(5, "Message is too short"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

interface ComposeResult {
  gmailUrl: string;
  mailtoUrl: string;
  subject: string;
  popupBlocked: boolean;
}

function buildContactComposeLinks(data: ContactFormValues): {
  gmailUrl: string;
  mailtoUrl: string;
  subject: string;
} {
  const name = data.Name.trim();
  const email = data["E-mail"].trim();
  const company = data.Company?.trim();
  const phone = data.Phone?.trim();
  const message = data.Message.trim();

  const subject = company
    ? `Portfolio Inquiry: ${company} (${name})`
    : `Portfolio Inquiry from ${name}`;

  const bodyLines = [
    message,
    "",
    "--",
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company / Project: ${company}` : null,
    phone ? `Phone / WhatsApp: ${phone}` : null,
  ].filter((line): line is string => line !== null);

  const body = bodyLines.join("\n");

  const gmailParams = new URLSearchParams({
    fs: "1",
    tf: "cm",
    source: "mailto",
    su: subject,
    to: PROFILE.email,
    body,
  });

  const mailtoParams = new URLSearchParams({
    subject,
    body,
  });

  return {
    gmailUrl: `https://mail.google.com/mail/u/0/?${gmailParams.toString()}`,
    mailtoUrl: `mailto:${PROFILE.email}?${mailtoParams.toString().replace(/\+/g, "%20")}`,
    subject,
  };
}

export default function ContactForm() {
  const [composeResult, setComposeResult] = useState<ComposeResult | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    const links = buildContactComposeLinks(data);
    const popup = window.open(links.gmailUrl, "_blank");
    if (popup) {
      try {
        popup.opener = null;
      } catch {
        // ignore cross-origin opener guard
      }
    }
    const popupBlocked = !popup || popup.closed;

    setComposeResult({
      ...links,
      popupBlocked,
    });

    if (popupBlocked) {
      toast.info(
        `Popup blocked by your browser. Click Open in Gmail below to email ${PROFILE.email}.`,
      );
    } else {
      reset();
      toast.success(
        `Gmail compose opened in a new tab addressed to ${PROFILE.email}.`,
      );
    }
  };

  return (
    <>
      <div className="mxd-section mxd-section-inner-form padding-default">
        <div className="mxd-container grid-container">
          <div className="mxd-block">
            <div className="container-fluid px-0">
              <div className="row gx-0">
                <div className="col-12 col-xl-2 mxd-grid-item no-margin" />
                <div className="col-12 col-xl-8">
                  <div className="mxd-block__content contact">
                    <div className="mxd-block__inner-form loading__fade">
                      <div className="form-container">
                        <form
                          className="form contact-form"
                          id="contact-form"
                          onSubmit={handleSubmit(onSubmit)}
                        >
                          <div className="container-fluid p-0">
                            <div className="row gx-0">
                              <div className="col-12 col-md-6 mxd-grid-item anim-uni-in-up">
                                <input
                                  type="text"
                                  placeholder="Your name*"
                                  {...register("Name")}
                                />
                                {errors.Name && (
                                  <p className="error-message">
                                    {errors.Name.message}
                                  </p>
                                )}
                              </div>
                              <div className="col-12 col-md-6 mxd-grid-item anim-uni-in-up">
                                <input
                                  type="text"
                                  placeholder="Company / Project"
                                  {...register("Company")}
                                />
                              </div>
                              <div className="col-12 col-md-6 mxd-grid-item anim-uni-in-up">
                                <input
                                  type="email"
                                  placeholder="Email*"
                                  {...register("E-mail")}
                                />
                                {errors["E-mail"] && (
                                  <p className="error-message">
                                    {errors["E-mail"].message}
                                  </p>
                                )}
                              </div>
                              <div className="col-12 col-md-6 mxd-grid-item anim-uni-in-up">
                                <input
                                  type="tel"
                                  placeholder="Phone / WhatsApp"
                                  {...register("Phone")}
                                />
                              </div>
                              <div className="col-12 mxd-grid-item anim-uni-in-up">
                                <textarea
                                  placeholder="A few words about your project*"
                                  {...register("Message")}
                                />
                                {errors.Message && (
                                  <p className="error-message">
                                    {errors.Message.message}
                                  </p>
                                )}
                              </div>
                              <div className="col-12 mxd-grid-item anim-uni-in-up">
                                <AnimatedButton
                                  text="Send via Gmail"
                                  position="next"
                                  as="button"
                                  className="btn btn-anim btn-default btn-large btn-opposite slide-right-up"
                                  type="submit"
                                  disabled={isSubmitting}
                                >
                                  <i className="ph-bold ph-arrow-up-right" />
                                </AnimatedButton>
                              </div>
                            </div>
                          </div>
                        </form>
                        {composeResult ? (
                          <div
                            className="kj-contact-status"
                            role="status"
                            aria-live="polite"
                          >
                            <p className="t-bright t-small">
                              {composeResult.popupBlocked
                                ? `Your browser blocked the new tab. Use the direct button below to open Gmail pre-filled for ${PROFILE.email}.`
                                : `Gmail compose opened in a new tab for ${PROFILE.email} ("${composeResult.subject}"). If it did not appear, open it below.`}
                            </p>
                            <div className="kj-contact-status__actions">
                              <a
                                className="btn btn-default btn-opposite"
                                href={composeResult.gmailUrl}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <span className="btn-caption">
                                  Open in Gmail
                                </span>
                                <i className="ph-bold ph-arrow-up-right" />
                              </a>
                              <a
                                className="btn btn-default btn-outline"
                                href={composeResult.mailtoUrl}
                              >
                                <span className="btn-caption">
                                  Open Mail App
                                </span>
                                <i className="ph-bold ph-envelope" />
                              </a>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="bottom-right" />
    </>
  );
}
