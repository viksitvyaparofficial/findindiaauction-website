import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { getMongoClient } from "@/lib/mongodb";

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Try Render Backend first
    try {
      const backendRes = await fetch(`${BACKEND_URL}/api/customer/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (backendRes.status !== 404 && backendRes.status < 500) {
        const data = await backendRes.json();
        if (!backendRes.ok) {
          return NextResponse.json({ error: data.error || "Login failed." }, { status: backendRes.status });
        }
        const res = NextResponse.json({ ok: true, profile: data.profile });
        res.cookies.set("fia_customer_token", data.token, { httpOnly: true, path: "/", maxAge: 7 * 86400, sameSite: "lax" });
        res.cookies.set("fia_user_session", "authenticated", { path: "/", maxAge: 7 * 86400, sameSite: "lax" });
        res.cookies.set("fia_user_profile", JSON.stringify(data.profile), { path: "/", maxAge: 7 * 86400, sameSite: "lax" });
        return res;
      }
    } catch {
      // Fallback to direct MongoDB
    }

    // 2. Direct MongoDB fallback
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    let profile = { name: email.split("@")[0], email, phone: "", city: "", createdAt: new Date().toISOString() };
    const client = getMongoClient();
    if (client) {
      const conn = await client;
      const db = conn.db();
      const user = await db.collection("WebsiteUser").findOne({ email });
      if (!user) {
        return NextResponse.json({ error: "Account not found. Please register first." }, { status: 401 });
      }
      if (user.scryptHash) {
        const [salt, key] = String(user.scryptHash).split(":");
        const derived = crypto.scryptSync(password, salt, 64).toString("hex");
        if (derived !== key) {
          return NextResponse.json({ error: "Invalid password. Please try again." }, { status: 401 });
        }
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
    res.cookies.set("fia_user_session", "authenticated", { path: "/", maxAge: 7 * 86400, sameSite: "lax" });
    res.cookies.set("fia_user_profile", JSON.stringify(profile), { path: "/", maxAge: 7 * 86400, sameSite: "lax" });
    return res;
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
