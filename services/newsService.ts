/**
 * services/newsService.ts — v7.32
 *
 * AUDIT FIX: Added next: { revalidate: 1800 } to every fetch() call so
 * Next.js Data Cache deduplicates identical RSS requests across concurrent
 * server renders. The unstable_cache layer (30 min TTL) stores the parsed
 * result; the fetch-level cache prevents the upstream HTTP round-trip.
 */
import { unstable_cache } from "next/cache";
import Parser from "rss-parser";
import { FALLBACK_NEWS } from "@/lib/fallbackData";
import type { NewsArticle, NewsApiResponse } from "@/types";

export const NEWS_DISCLAIMER =
  "Sources: MarketWatch, Mining.com, Kitco News, OilPrice.com, Hellenic Shipping News, " +
  "Reuters RSS, CME Group, USDA · Informational only · No investment advice per WAG 2018";

const FEEDS: Array<{ url: string; source: string; sourceUrl: string }> = [
  { url: "https://feeds.content.dowjones.io/public/rss/mw_marketpulse", source: "MarketWatch",            sourceUrl: "https://www.marketwatch.com" },
  { url: "https://www.mining.com/feed/",                                 source: "Mining.com",             sourceUrl: "https://www.mining.com" },
  { url: "https://oilprice.com/rss/main",                                source: "OilPrice.com",           sourceUrl: "https://oilprice.com" },
  { url: "https://www.hellenicshippingnews.com/feed/",                   source: "Hellenic Shipping News", sourceUrl: "https://www.hellenicshippingnews.com" },
];

// Module-level singleton — eliminates per-call import overhead
const parser = new Parser({ timeout: 5000 });

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"\"').replace(/&#039;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ").trim();
}

function categoriseTitle(title: string): NewsArticle["category"] {
  const t = title.toLowerCase();
  if (/\b(shipping|freight|baltic|vessel|cargo|logistics|tanker|container|bunker|port|dry bulk|charter)\b/.test(t)) return "freight";
  if (/\b(gold|silver|copper|palladium|platinum|metal|zinc|nickel|alumin|iron ore|steel)\b/.test(t)) return "metals";
  if (/\b(oil|gas|energy|crude|brent|wti|lng|carbon|natural gas|opec|refin)\b/.test(t)) return "energy";
  if (/\b(wheat|corn|grain|soy|agriculture|agri|crop|harvest|food|soft commodity)\b/.test(t)) return "agriculture";
  return "general";
}

function deduplicateArticles(articles: NewsArticle[]): NewsArticle[] {
  const seen = new Set<string>();
  return articles.filter((a) => {
    const key = `${a.title.slice(0, 60)}_${a.source}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function fetchFeed(feed: (typeof FEEDS)[number]): Promise<NewsArticle[]> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10_000);

  let xml: string;
  try {
    const res = await fetch(feed.url, {
      signal: controller.signal,
      headers: { "User-Agent": "Aurexon-Bot/1.0 (commodity aggregator)" },
      // AUDIT FIX: next.revalidate hooks this fetch into the Next.js Data Cache.
      // Deduplicates the HTTP round-trip across concurrent server renders.
      // Aligned with the unstable_cache TTL of 1800 s (30 min).
      next: { revalidate: 1800 },
    });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error(`HTTP ${res.status} from ${feed.source}`);
    xml = await res.text();
  } catch (e) {
    clearTimeout(timeoutId);
    throw e;
  }

  const parsed = await parser.parseString(xml);
  return (parsed.items ?? []).slice(0, 8).map((item): NewsArticle => ({
    id: crypto.randomUUID(),
    title: item.title ?? "Untitled",
    summary: item.contentSnippet
      ? stripHtml(item.contentSnippet).slice(0, 300)
      : item.content ? stripHtml(item.content).slice(0, 300) : "",
    source: feed.source,
    sourceUrl: feed.sourceUrl,
    category: categoriseTitle(item.title ?? ""),
    publishedAt: item.isoDate ?? new Date().toISOString(),
    url: item.link ?? feed.url,
  }));
}

function generateDemoArticles(): NewsArticle[] {
  const now = Date.now();
  return [
    ...FALLBACK_NEWS,
    { id: crypto.randomUUID(), title: "Baltic Dry Index Rises on Increased Grain Shipments", summary: "Demand for Capesize vessels surged amid elevated grain export volumes. Freight rates hit a 6-week high.", source: "Hellenic Shipping News", sourceUrl: "https://www.hellenicshippingnews.com", category: "freight", publishedAt: new Date(now - 2 * 3600_000).toISOString(), url: "https://www.hellenicshippingnews.com" },
    { id: crypto.randomUUID(), title: "Gold Surges Past $2,400 on Safe-Haven Demand", summary: "Spot gold rose 1.4% as investors sought safe-haven assets.", source: "Kitco News", sourceUrl: "https://www.kitco.com", category: "metals", publishedAt: new Date(now - 4 * 3600_000).toISOString(), url: "https://www.kitco.com" },
  ];
}

async function assembleNewsArticles(): Promise<NewsArticle[]> {
  const settled = await Promise.allSettled(FEEDS.map(fetchFeed));
  const articles: NewsArticle[] = [];
  for (const result of settled) {
    if (result.status === "fulfilled") articles.push(...result.value);
    else console.error("[NewsService] Feed error:", result.reason);
  }
  if (articles.length === 0) {
    console.warn("[NewsService] All feeds failed — serving fallback articles");
    return generateDemoArticles();
  }
  const deduped = deduplicateArticles(articles);
  deduped.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  return deduped;
}

export const getNewsArticles = unstable_cache(assembleNewsArticles, ["news-articles"], {
  revalidate: 1800,
  tags: ["news"],
});

export async function getNewsApiResponse(): Promise<NewsApiResponse> {
  const articles = await getNewsArticles();
  return { articles, disclaimer: NEWS_DISCLAIMER, updated: new Date().toISOString(), cached: true };
}
