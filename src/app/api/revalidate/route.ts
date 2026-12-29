import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

async function verifyHmacSignature(
  payload: string,
  signatureHeader: string | null,
  secret: string
): Promise<boolean> {
  if (!signatureHeader) return false;

  // Support either raw hex HMAC or simple bearer secret for quick testing
  if (signatureHeader === secret) return true;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payload)
  );
  const expectedHex = Array.from(new Uint8Array(sigBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  return signatureHeader.toLowerCase().includes(expectedHex);
}

const TYPE_TO_TAGS: Record<string, string[]> = {
  siteSettings: ["siteSettings"],
  homePage: ["homePage"],
  coachingPage: ["homePage"],
  aboutPage: ["homePage"],
  reviewsPage: ["reviews"],
  contactPage: ["siteSettings"],
  article: ["articles"],
  topic: ["articles"],
  review: ["reviews"],
  program: ["programs", "homePage"],
  faqItem: ["faqs", "homePage"],
  credential: ["credentials", "homePage"],
  universityCoursework: ["credentials", "homePage"],
  legalPage: ["legal"],
};

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const rawBody = await request.text();

  if (secret) {
    const sig =
      request.headers.get("sanity-webhook-signature") ||
      request.headers.get("x-revalidate-secret");
    const valid = await verifyHmacSignature(rawBody, sig, secret);
    if (!valid) {
      return NextResponse.json(
        { ok: false, error: "Invalid revalidation signature" },
        { status: 401 }
      );
    }
  }

  try {
    const body = rawBody ? JSON.parse(rawBody) : {};
    const docType: string = body._type || "";
    const slug: string | undefined =
      typeof body.slug === "string" ? body.slug : body.slug?.current;

    const tags = new Set<string>(TYPE_TO_TAGS[docType] || ["homePage", "articles"]);
    if (docType === "article" && slug) {
      tags.add(`article:${slug}`);
    }
    if (docType === "legalPage" && slug) {
      tags.add(`legal:${slug}`);
    }

    for (const tag of tags) {
      revalidateTag(tag);
    }

    return NextResponse.json({
      ok: true,
      revalidated: Array.from(tags),
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }
}
