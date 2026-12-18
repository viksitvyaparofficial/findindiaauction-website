import { AUCTIONS_DATA, AuctionItem } from "@/data/auctions";

const ADMIN_API_URL =
  process.env.NEXT_PUBLIC_ADMIN_API_URL || "http://localhost:3000/api/public/properties";

export async function fetchSyncedProperties(): Promise<AuctionItem[]> {
  try {
    const res = await fetch(ADMIN_API_URL, { cache: "no-store" });
    if (!res.ok) return AUCTIONS_DATA;
    const data = await res.json();
    if (Array.isArray(data.items) && data.items.length > 0) {
      return data.items as AuctionItem[];
    }
    return AUCTIONS_DATA;
  } catch {
    return AUCTIONS_DATA;
  }
}
