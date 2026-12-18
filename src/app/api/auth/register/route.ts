import { NextRequest, NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").replace(/\D/g, "").slice(-10);
    const city = String(body.city || "").trim();
    const password = String(body.password || "");

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!PHONE_REGEX.test(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const profile = {
      name,
      email,
      phone,
      city,
      createdAt: new Date().toISOString(),
    };

    const client = getMongoClient();
    if (client) {
      const conn = await client;
      const db = conn.db();
      const existing = await db.collection("WebsiteUser").findOne({
        $or: [{ email }, { phone }],
      });
      if (existing) {
        return NextResponse.json(
          { error: "An account with this email or phone already exists." },
          { status: 409 }
        );
      }
      await db.collection("WebsiteUser").insertOne({
        ...profile,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }

    const res = NextResponse.json({ ok: true, profile }, { status: 201 });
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
    return NextResponse.json({ error: "Registration failed." }, { status: 500 });
  }
}
