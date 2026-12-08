import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/article-detail";
import { articles } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article
    ? { title: article.title, description: article.excerpt }
    : { title: "Insight" };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  if (!articles.some((article) => article.slug === slug)) notFound();
  return <ArticleDetail slug={slug} backHref="/insights" backLabel="All insights" />;
}
