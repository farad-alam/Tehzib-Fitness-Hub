import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const target = searchParams.get("redirect") || "/";

  const expectedSecret = process.env.SANITY_PREVIEW_SECRET;
  if (expectedSecret && secret !== expectedSecret) {
    return NextResponse.json(
      { ok: false, error: "Invalid preview secret" },
      { status: 401 }
    );
  }

  // Prevent open redirect outside site
  const safePath = target.startsWith("/") && !target.startsWith("//") ? target : "/";
  const dm = await draftMode();
  dm.enable();
  redirect(safePath);
}
