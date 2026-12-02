import { PROFILE } from "@/data/portfolio";

export interface ComposeMailInput {
  subject: string;
  body: string;
  recipient?: string;
}

export interface ComposeLinks {
  gmailUrl: string;
  mailtoUrl: string;
  subject: string;
  recipient: string;
}

/**
 * Builds both a pre-filled Gmail web compose URL and a standard mailto fallback URL.
 */
export function buildComposeLinks({
  subject,
  body,
  recipient = PROFILE.email,
}: ComposeMailInput): ComposeLinks {
  const gmailParams = new URLSearchParams({
    fs: "1",
    tf: "cm",
    source: "mailto",
    su: subject,
    to: recipient,
    body,
  });

  const mailtoParams = new URLSearchParams({
    subject,
    body,
  });

  return {
    gmailUrl: `https://mail.google.com/mail/u/0/?${gmailParams.toString()}`,
    mailtoUrl: `mailto:${recipient}?${mailtoParams.toString().replace(/\+/g, "%20")}`,
    subject,
    recipient,
  };
}

/**
 * Opens Gmail web compose in a new tab without leaving an opener reference and reports popup blocking.
 */
export function openGmailComposeTab(gmailUrl: string): boolean {
  const popup = window.open(gmailUrl, "_blank");
  if (popup) {
    try {
      popup.opener = null;
    } catch {
      // ignore cross-origin opener restriction
    }
  }
  return !popup || popup.closed;
}
