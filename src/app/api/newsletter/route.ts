import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { buildWelcomeEmail } from "@/lib/email/welcome-template";

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  locale: z.enum(["bn", "en"]).default("bn"),
  sourcePath: z.string().max(240).optional(),
  turnstileToken: z.string().optional(),
});

async function verifyTurnstile(token: string | undefined, secret: string) {
  if (!token) return false;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);

  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: form,
    }
  );
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            parsed.error.issues[0]?.message ||
            "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    const { email, locale, sourcePath, turnstileToken } = parsed.data;

    // 1. Verify Cloudflare Turnstile if configured
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    if (turnstileSecret) {
      const passed = await verifyTurnstile(turnstileToken, turnstileSecret);
      if (!passed) {
        return NextResponse.json(
          {
            ok: false,
            error:
              locale === "bn"
                ? "নিরাপত্তা যাচাই সম্পন্ন হয়নি। অনুগ্রহ করে আবার চেষ্টা করুন।"
                : "Security verification failed. Please try again.",
          },
          { status: 403 }
        );
      }
    }

    // 2. Save to Client-Owned Resend Audience + Send Automated Welcome Email
    const resendKey = process.env.RESEND_API_KEY;
    const audienceId = process.env.RESEND_AUDIENCE_ID;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "Tehzib Fitness Hub <hello@tehzibfitnesshub.com>";

    let welcomeEmailSent = false;
    let storedInAudience = false;

    if (resendKey) {
      const resend = new Resend(resendKey);

      if (audienceId) {
        try {
          await resend.contacts.create({
            email,
            audienceId,
            unsubscribed: false,
          });
          storedInAudience = true;
        } catch (err) {
          console.warn("[newsletter] Audience add warning:", err);
        }
      }

      try {
        const welcome = buildWelcomeEmail(locale);
        await resend.emails.send({
          from: fromEmail,
          to: email,
          subject: welcome.subject,
          html: welcome.html,
          text: welcome.text,
        });
        welcomeEmailSent = true;
      } catch (err) {
        console.warn("[newsletter] Welcome email send warning:", err);
      }
    } else {
      // Development preview mode before RESEND_API_KEY is added
      console.info(
        JSON.stringify({
          event: "newsletter_signup_preview_mode",
          email,
          locale,
          sourcePath: sourcePath || "/",
        })
      );
    }

    return NextResponse.json({
      ok: true,
      storedInAudience,
      welcomeEmailSent,
      mode: resendKey ? "live" : "preview",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process subscription." },
      { status: 500 }
    );
  }
}
