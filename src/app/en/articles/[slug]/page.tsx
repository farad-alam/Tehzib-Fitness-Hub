import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleBySlugFromCms, getArticles } from "@/lib/data/cms";
import { buildLanguageAlternates } from "@/lib/i18n";
import { ArticleReaderView } from "@/components/articles/ArticleReaderView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const all = await getArticles();
  return all.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlugFromCms(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: buildLanguageAlternates(`/articles/${article.slug}`),
  };
}

export default async function EnglishArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlugFromCms(slug);
  if (!article) notFound();
  return <ArticleReaderView article={article} locale="en" />;
}
