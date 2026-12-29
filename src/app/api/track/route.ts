import { NextResponse } from "next/server";
import { z } from "zod";

const trackEventSchema = z.object({
  type: z.enum(["chat_click", "newsletter_subscribe", "article_share"]),
  channel: z.enum(["whatsapp", "messenger"]).optional(),
  intent: z.string().max(64).optional(),
  ctaId: z.string().max(120).optional(),
  pagePath: z.string().max(260),
  locale: z.enum(["bn", "en"]),
  timestamp: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = trackEventSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid telemetry event" },
        { status: 400 }
      );
    }

    // Structured log captured cleanly by Cloudflare Workers Observability
    console.info(
      JSON.stringify({
        event: "tehzib_lead_telemetry",
        ...parsed.data,
        receivedAt: new Date().toISOString(),
      })
    );

    return NextResponse.json({ ok: true }, { status: 202 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed request body" },
      { status: 400 }
    );
  }
}
