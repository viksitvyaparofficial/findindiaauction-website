export interface CmsSectionData {
  title?: string;
  subtitle?: string;
  body?: string;
  imageUrl?: string;
  buttonText?: string;
  buttonUrl?: string;
}

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "https://findindiaauction-backend.onrender.com";

export async function fetchPublishedCmsSection(section: string): Promise<CmsSectionData | null> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/content/${encodeURIComponent(section)}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { item?: { data?: CmsSectionData } };
    return json.item?.data ?? null;
  } catch {
    return null;
  }
}
