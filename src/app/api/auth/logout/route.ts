import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete("fia_customer_token");
  res.cookies.delete("fia_user_session");
  res.cookies.delete("fia_user_profile");
  return res;
}
