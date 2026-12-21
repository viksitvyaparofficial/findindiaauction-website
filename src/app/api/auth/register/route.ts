import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const backendRes = await fetch(`${BACKEND_URL}/api/customer/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await backendRes.json();
    if (!backendRes.ok) {
      return NextResponse.json({ error: data.error || "Registration failed." }, { status: backendRes.status });
    }

    const res = NextResponse.json({ ok: true, profile: data.profile }, { status: 201 });
    res.cookies.set("fia_customer_token", data.token, {
      httpOnly: true,
      path: "/",
      maxAge: 7 * 86400,
      sameSite: "lax",
    });
    res.cookies.set("fia_user_session", "authenticated", {
      path: "/",
      maxAge: 7 * 86400,
      sameSite: "lax",
    });
    res.cookies.set("fia_user_profile", JSON.stringify(data.profile), {
      path: "/",
      maxAge: 7 * 86400,
      sameSite: "lax",
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Registration failed." }, { status: 500 });
  }
}
