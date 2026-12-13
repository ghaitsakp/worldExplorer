export interface PhotoSpec {
  /** Exact English Wikipedia article title (e.g. "Borobudur", "Eiffel_Tower") */
  wikiTitle: string;
  /** Optional fallback search query if direct summary lookup lacks a thumbnail */
  searchQuery?: string;
}

const CACHE_KEY = 'we_wiki_photo_cache_v2';
const memoryCache = new Map<string, string | null>();
const inflightRequests = new Map<string, Promise<string | null>>();

let cacheLoaded = false;
function loadPersistentCache() {
  if (cacheLoaded || typeof window === 'undefined') return;
  cacheLoaded = true;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, string>;
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'string' && v.startsWith('http')) {
        memoryCache.set(k, v);
      }
    }
  } catch {
    // Ignore localStorage parsing errors
  }
}

function saveToPersistentCache(key: string, url: string) {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    const parsed: Record<string, string> = raw ? JSON.parse(raw) : {};
    parsed[key] = url;
    // Keep cache compact (max ~350 entries)
    const keys = Object.keys(parsed);
    if (keys.length > 350) {
      delete parsed[keys[0]];
    }
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore quota errors
  }
}

// Concurrency limiter to keep Wikipedia REST calls polite when rendering grids
const MAX_CONCURRENT = 6;
let activeCount = 0;
const queue: Array<() => void> = [];

async function withConcurrency<T>(fn: () => Promise<T>): Promise<T> {
  if (activeCount >= MAX_CONCURRENT) {
    await new Promise<void>((resolve) => queue.push(resolve));
  }
  activeCount++;
  try {
    return await fn();
  } finally {
    activeCount--;
    const next = queue.shift();
    if (next) next();
  }
}

async function fetchSummaryThumbnail(title: string): Promise<string | null> {
  try {
    const clean = title.trim().replace(/\s+/g, '_');
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(clean)}`
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      thumbnail?: { source?: string };
      originalimage?: { source?: string };
    };
    const src = data.thumbnail?.source || data.originalimage?.source;
    if (!src) return null;
    // Skip SVG maps/icons when searching for real photos if possible
    if (src.toLowerCase().endsWith('.svg') || src.toLowerCase().includes('.svg.png')) {
      return null;
    }
    return src;
  } catch {
    return null;
  }
}

async function fetchSearchThumbnail(query: string): Promise<string | null> {
  try {
    const url =
      `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
        query
      )}&gsrlimit=3&prop=pageimages&piprop=thumbnail&pithumbsize=500&format=json&origin=*`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      query?: {
        pages?: Record<
          string,
          { index?: number; thumbnail?: { source?: string } }
        >;
      };
    };
    const pages = Object.values(data.query?.pages || {}).sort(
      (a, b) => (a.index || 99) - (b.index || 99)
    );
    for (const p of pages) {
      const src = p.thumbnail?.source;
      if (src && !src.toLowerCase().includes('.svg')) {
        return src;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export async function resolveRealPhotoUrl(spec: PhotoSpec): Promise<string | null> {
  loadPersistentCache();
  const cacheKey = `${spec.wikiTitle}|${spec.searchQuery || ''}`;

  if (memoryCache.has(cacheKey)) {
    return memoryCache.get(cacheKey) ?? null;
  }
  const existingPromise = inflightRequests.get(cacheKey);
  if (existingPromise) return existingPromise;

  const task = withConcurrency(async () => {
    let url = await fetchSummaryThumbnail(spec.wikiTitle);
    if (!url && spec.searchQuery) {
      url = await fetchSearchThumbnail(spec.searchQuery);
    }
    if (!url) {
      url = await fetchSearchThumbnail(spec.wikiTitle.replace(/_/g, ' '));
    }
    memoryCache.set(cacheKey, url);
    if (url) {
      saveToPersistentCache(cacheKey, url);
    }
    return url;
  }).finally(() => {
    inflightRequests.delete(cacheKey);
  });

  inflightRequests.set(cacheKey, task);
  return task;
}
