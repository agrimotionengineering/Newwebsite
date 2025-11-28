import { Metadata } from 'next';

interface PageMetadata {
  title: string;
  description: string;
  keywords?: string;
}

export function generateMetadata(page: PageMetadata): Metadata {
  const siteName = 'Project Wheat and Rice';
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://projectwheatrice.org';

  return {
    title: `${page.title} | ${siteName}`,
    description: page.description,
    keywords: page.keywords || 'NGO, hunger relief, food security, sustainable agriculture, wheat, rice, global development',
    authors: [{ name: 'Project Wheat and Rice Foundation' }],
    openGraph: {
      title: `${page.title} | ${siteName}`,
      description: page.description,
      type: 'website',
      locale: 'en_US',
      siteName,
      url: baseUrl,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${page.title} | ${siteName}`,
      description: page.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
