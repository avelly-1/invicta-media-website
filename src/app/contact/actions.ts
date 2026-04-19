"use server";

import { Resend } from "resend";

export type ContactState = {
  success: boolean;
  error: string | null;
};

export async function submitContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const company = formData.get("company") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { success: false, error: "Please fill in all required fields." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      success: false,
      error: "Contact form is not configured yet. Please email us directly at support@invicta-media.co",
    };
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: "Invicta Media Website <onboarding@resend.dev>",
    to: ["support@invicta-media.co"],
    replyTo: email,
    subject: `Contact Form: ${name}${company ? ` (${company})` : ""}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      ``,
      `Message:`,
      message,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  if (error) {
    console.error("Resend error:", error);
    return {
      success: false,
      error: "Failed to send message. Please try again or email us directly.",
    };
  }

  return { success: true, error: null };
}
