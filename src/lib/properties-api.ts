import { AUCTIONS_DATA, AuctionItem } from "@/data/auctions";

const ADMIN_API_URL =
  process.env.NEXT_PUBLIC_ADMIN_API_URL || "https://dashboard.findindiaauction.com/api/public/properties";
const BACKEND_PUBLIC_URL = `${process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "https://findindiaauction-backend.onrender.com"}/api/properties/public`;

export async function fetchSyncedProperties(): Promise<AuctionItem[]> {
  const urls = [BACKEND_PUBLIC_URL, ADMIN_API_URL].filter(Boolean);

  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) continue;
      const data = await res.json();
      if (Array.isArray(data.items) && data.items.length > 0) {
        return data.items as AuctionItem[];
      }
    } catch {
      // try next source
    }
  }
  return AUCTIONS_DATA;
}
