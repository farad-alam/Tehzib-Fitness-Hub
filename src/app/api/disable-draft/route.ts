import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const target = searchParams.get("redirect") || "/";
  const safePath = target.startsWith("/") && !target.startsWith("//") ? target : "/";

  const dm = await draftMode();
  dm.disable();
  redirect(safePath);
}
