import type { MetadataRoute } from "next";
import { createBuildClient } from "@/lib/supabase/server";

const BASE_URL = "https://tokbebek.com.tr";

type SlugRow = { slug: string; updated_at: string };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createBuildClient() as any;

  const [recipesRes, articlesRes] = await Promise.all([
    supabase.from("recipes").select("slug, updated_at").eq("is_published", true),
    supabase.from("articles").select("slug, updated_at").eq("is_published", true),
  ]);

  // Hata varsa boş sitemap yayınlamak yerine build'i durdur
  if (recipesRes.error) {
    throw new Error(`Sitemap: recipes okunamadı: ${recipesRes.error.message}`);
  }
  if (articlesRes.error) {
    throw new Error(`Sitemap: articles okunamadı: ${articlesRes.error.message}`);
  }

  const recipes = (recipesRes.data ?? []) as SlugRow[];
  const articles = (articlesRes.data ?? []) as SlugRow[];

  const recipeUrls: MetadataRoute.Sitemap = recipes.map((recipe) => ({
    url: `${BASE_URL}/tarifler/${encodeURIComponent(recipe.slug)}`,
    lastModified: new Date(recipe.updated_at),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const articleUrls: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${BASE_URL}/akademi/${encodeURIComponent(article.slug)}`,
    lastModified: new Date(article.updated_at),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    // Ana sayfalar
    { url: BASE_URL, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/tarifler`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${BASE_URL}/akademi`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/akademi/arsiv`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    // Yaş grubu açılış sayfaları
    { url: `${BASE_URL}/4-6-ay`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/6-9-ay`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/9-12-ay`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/12-24-ay`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/24-36-ay`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },

    // Çözüm Merkezi
    { url: `${BASE_URL}/destek`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/destek/gaz-sancisi`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/destek/dis-cikarma`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/destek/kabizlik`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/destek/secici-yeme`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/destek/bagisiklik`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/destek/demir-eksikligi`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/destek/ishal`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/destek/reflu`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/destek/ates`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },

    // Bilgi sayfaları
    { url: `${BASE_URL}/hakkimizda`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE_URL}/iletisim`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE_URL}/gizlilik`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/kullanim-kosullari`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  return [...staticPages, ...recipeUrls, ...articleUrls];
}