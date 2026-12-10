export type EmailSendResult = {
  status: "sent" | "failed" | "skipped";
  providerId: string | null;
  error: string | null;
};

export type EmailMessage = {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
};

export async function sendResendEmail(message: EmailMessage): Promise<EmailSendResult> {
  const apiKey = Deno.env.get("RESEND_API_KEY")?.trim();
  const domainVerified = Deno.env.get("RESEND_DOMAIN_VERIFIED")?.trim().toLowerCase() === "true";
  const configuredFrom = Deno.env.get("RESEND_FROM_EMAIL")?.trim();

  if (!apiKey) {
    return {
      status: "skipped",
      providerId: null,
      error: "RESEND_API_KEY is not configured.",
    };
  }

  // Honor Section 4 rule: only use notifications@solensaenterprise.com after domain verification
  const fromAddress = domainVerified
    ? configuredFrom || "Solensa Enterprise <notifications@solensaenterprise.com>"
    : "Solensa Enterprise <onboarding@resend.dev>";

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
      name?: string;
    };

    if (!response.ok) {
      return {
        status: "failed",
        providerId: null,
        error: data.message || `Resend returned HTTP ${response.status}`,
      };
    }

    return {
      status: "sent",
      providerId: data.id ?? null,
      error: null,
    };
  } catch (err) {
    return {
      status: "failed",
      providerId: null,
      error: err instanceof Error ? err.message : "Network error sending email via Resend",
    };
  }
}

export function getAdminNotificationEmail(): string {
  return Deno.env.get("ADMIN_NOTIFICATION_EMAIL")?.trim() || "davidryan01542@gmail.com";
}

export function isDomainVerifiedForVisitorEmail(): boolean {
  return Deno.env.get("RESEND_DOMAIN_VERIFIED")?.trim().toLowerCase() === "true";
}
