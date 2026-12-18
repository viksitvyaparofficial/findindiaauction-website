import { NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";
import { fetchSyncedProperties } from "@/lib/properties-api";

export async function GET() {
  // 1. Try direct MongoDB connection if MONGODB_URI is configured
  try {
    const client = getMongoClient();
    if (client) {
      const conn = await client;
      const db = conn.db();
      const docs = await db
        .collection("Property")
        .find({ status: "PUBLISHED", isDeleted: { $ne: true } })
        .sort({ updatedAt: -1 })
        .toArray();

      if (docs.length > 0) {
        const items = docs.map((p) => ({
          id: p.propertyCode,
          title: p.title,
          propertyType: p.propertyType,
          society: p.society || undefined,
          bankName: p.bankName,
          branch: p.branch,
          reservePrice: p.reservePrice,
          originalPrice: p.originalPrice || undefined,
          discountPercent: p.discountPercent || undefined,
          emdAmount: p.emdAmount,
          emdLastDate: p.emdLastDate,
          auctionDate: p.auctionDate,
          auctionTime: p.auctionTime,
          areaSqFt: p.areaSqFt,
          possessionType: p.possessionType,
          city: p.city,
          locality: p.locality,
          state: p.state,
          address: p.address,
          borrowerName: p.borrowerName,
          authorisedOfficer: p.authorisedOfficer,
          officerContact: p.officerContact,
          serviceProvider: p.serviceProvider,
          inspectionDate: p.inspectionDate,
          imageUrl: p.imageUrl,
          description: p.description,
          featured: p.featured,
        }));
        return NextResponse.json({ source: "mongodb", count: items.length, items });
      }
    }
  } catch {
    // Fall through to Admin API / static fallback
  }

  // 2. Try Admin Dashboard API (or fallback to AUCTIONS_DATA)
  const items = await fetchSyncedProperties();
  return NextResponse.json({ source: "admin-api", count: items.length, items });
}
