import { NextRequest, NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    let profile = {
      name: email.split("@")[0],
      email,
      phone: "",
      city: "",
      createdAt: new Date().toISOString(),
    };

    const client = getMongoClient();
    if (client) {
      const conn = await client;
      const db = conn.db();
      const user = await db.collection("WebsiteUser").findOne({ email });
      if (!user) {
        return NextResponse.json(
          { error: "Account not found. Please register first." },
          { status: 401 }
        );
      }
      profile = {
        name: String(user.name || ""),
        email: String(user.email || email),
        phone: String(user.phone || ""),
        city: String(user.city || ""),
        createdAt: user.createdAt ? new Date(user.createdAt).toISOString() : new Date().toISOString(),
      };
    }

    const res = NextResponse.json({ ok: true, profile });
    res.cookies.set("fia_user_session", "authenticated", {
      path: "/",
      maxAge: 86400,
      sameSite: "lax",
    });
    res.cookies.set("fia_user_profile", JSON.stringify(profile), {
      path: "/",
      maxAge: 86400,
      sameSite: "lax",
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
