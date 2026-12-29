export type EmailSendResult = {
  status: "sent" | "failed" | "skipped";
  providerId: string | null;
  error: string | null;
  attempts: number;
};

export type EmailMessage = {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
};

const RETRY_DELAYS_MS = [250, 750];

function isRetryableStatus(status: number): boolean {
  return status === 429 || status >= 500;
}

export async function sendResendEmail(message: EmailMessage): Promise<EmailSendResult> {
  const apiKey = Deno.env.get("RESEND_API_KEY")?.trim();
  const domainVerified = Deno.env.get("RESEND_DOMAIN_VERIFIED")?.trim().toLowerCase() === "true";
  const configuredFrom = Deno.env.get("RESEND_FROM_EMAIL")?.trim();

  if (!apiKey) {
    return {
      status: "skipped",
      providerId: null,
      error: "RESEND_API_KEY is not configured.",
      attempts: 0,
    };
  }

  // Honor domain verification requirement: only send from solensaenterprise.com once verified
  const fromAddress = domainVerified
    ? configuredFrom || "Solensa Enterprise <notifications@solensaenterprise.com>"
    : "Solensa Enterprise <onboarding@resend.dev>";

  const maxAttempts = RETRY_DELAYS_MS.length + 1;
  let lastError = "Unknown email delivery error.";

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [message.to],
          subject: message.subject,
          html: message.html,
          ...(message.replyTo ? { reply_to: message.replyTo } : {}),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        id?: string;
        message?: string;
      };

      if (response.ok) {
        return {
          status: "sent",
          providerId: data.id ?? null,
          error: null,
          attempts: attempt,
        };
      }

      lastError = data.message || `Resend returned HTTP ${response.status}`;
      if (!isRetryableStatus(response.status) || attempt === maxAttempts) {
        return {
          status: "failed",
          providerId: null,
          error: lastError,
          attempts: attempt,
        };
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Network error sending email via Resend";
      if (attempt === maxAttempts) {
        return {
          status: "failed",
          providerId: null,
          error: lastError,
          attempts: attempt,
        };
      }
    }

    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt - 1]));
  }

  return {
    status: "failed",
    providerId: null,
    error: lastError,
    attempts: maxAttempts,
  };
}

export function getAdminNotificationEmail(): string | null {
  const email = Deno.env.get("ADMIN_NOTIFICATION_EMAIL")?.trim();
  return email || null;
}

export async function sendAdminNotificationEmail(
  message: Omit<EmailMessage, "to">,
): Promise<EmailSendResult> {
  const to = getAdminNotificationEmail();
  if (!to) {
    return {
      status: "skipped",
      providerId: null,
      error: "ADMIN_NOTIFICATION_EMAIL is not configured.",
      attempts: 0,
    };
  }

  return sendResendEmail({ ...message, to });
}

export function isDomainVerifiedForVisitorEmail(): boolean {
  return Deno.env.get("RESEND_DOMAIN_VERIFIED")?.trim().toLowerCase() === "true";
}
