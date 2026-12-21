import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { getMongoClient } from "@/lib/mongodb";

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Try Render Backend first
    try {
      const backendRes = await fetch(`${BACKEND_URL}/api/customer/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (backendRes.status !== 404 && backendRes.status < 500) {
        const data = await backendRes.json();
        if (!backendRes.ok) {
          return NextResponse.json({ error: data.error || "Registration failed." }, { status: backendRes.status });
        }
        const res = NextResponse.json({ ok: true, profile: data.profile }, { status: 201 });
        res.cookies.set("fia_customer_token", data.token, { httpOnly: true, path: "/", maxAge: 7 * 86400, sameSite: "lax" });
        res.cookies.set("fia_user_session", "authenticated", { path: "/", maxAge: 7 * 86400, sameSite: "lax" });
        res.cookies.set("fia_user_profile", JSON.stringify(data.profile), { path: "/", maxAge: 7 * 86400, sameSite: "lax" });
        return res;
      }
    } catch {
      // Fallback to direct MongoDB
    }

    // 2. Direct MongoDB fallback
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").replace(/\D/g, "").slice(-10);
    const password = String(body.password || "");

    if (name.length < 2) return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    if (!EMAIL_REGEX.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    if (!PHONE_REGEX.test(phone)) return NextResponse.json({ error: "Please enter a valid 10-digit Indian mobile number." }, { status: 400 });
    if (password.length < 6) return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 });

    const profile = { name, email, phone, city: String(body.city || "").trim(), createdAt: new Date().toISOString() };
    try {
      const client = getMongoClient();
      if (client) {
        const conn = await client;
        const db = conn.db();
        const existing = await db.collection("WebsiteUser").findOne({ $or: [{ email }, { phone }] });
        if (existing) {
          return NextResponse.json({ error: "An account with this email or mobile number already exists." }, { status: 409 });
        }
        const salt = crypto.randomBytes(16).toString("hex");
        const hash = crypto.scryptSync(password, salt, 64).toString("hex");
        await db.collection("WebsiteUser").insertOne({
          ...profile,
          scryptHash: `${salt}:${hash}`,
          status: "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
    } catch (dbErr) {
      console.error("MongoDB fallback error:", dbErr);
    }

    const res = NextResponse.json({ ok: true, profile }, { status: 201 });
    res.cookies.set("fia_user_session", "authenticated", { path: "/", maxAge: 7 * 86400, sameSite: "lax" });
    res.cookies.set("fia_user_profile", JSON.stringify(profile), { path: "/", maxAge: 7 * 86400, sameSite: "lax" });
    return res;
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Registration failed." },
      { status: 500 }
    );
  }
}
