import { useTranslations } from 'next-intl';
import Card, { CardImage, CardContent, CardTitle, CardDescription } from '@/components/ui/Card';
import Link from 'next/link';
import { useLocale } from 'next-intl';

export default function NewsPage() {
  const t = useTranslations('news');
  const locale = useLocale();

  const newsArticles = [
    {
      id: 1,
      title: 'Record Harvest Success in East Africa',
      excerpt: '10,000 farmers achieve triple yields through our sustainable agriculture training program',
      category: 'Impact Story',
      date: '2025-01-15',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop',
      slug: 'record-harvest-east-africa',
    },
    {
      id: 2,
      title: 'New Partnership with Global Food Foundation',
      excerpt: 'Expanding our reach to 5 new countries with innovative food distribution program',
      category: 'Announcements',
      date: '2025-01-10',
      image: 'https://images.unsplash.com/photo-1593113646773-028c87088e2d?w=600&h=400&fit=crop',
      slug: 'partnership-global-food-foundation',
    },
    {
      id: 3,
      title: 'Community Spotlight: Rice Farmers in Vietnam',
      excerpt: 'How traditional knowledge meets modern techniques to transform livelihoods',
      category: 'Stories',
      date: '2025-01-05',
      image: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d1d5d9?w=600&h=400&fit=crop',
      slug: 'rice-farmers-vietnam',
    },
    {
      id: 4,
      title: '2024 Annual Report Released',
      excerpt: 'See the incredible impact we made together last year',
      category: 'Reports',
      date: '2025-01-01',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
      slug: '2024-annual-report',
    },
    {
      id: 5,
      title: 'New Mobile App Connects Farmers to Markets',
      excerpt: 'Technology innovation helping small-scale farmers get fair prices for their crops',
      category: 'Innovation',
      date: '2024-12-20',
      image: 'https://images.unsplash.com/photo-1556155092-490a1ba16284?w=600&h=400&fit=crop',
      slug: 'mobile-app-farmers-markets',
    },
    {
      id: 6,
      title: 'Volunteer Spotlight: Meet Dr. Sarah Chen',
      excerpt: 'Agricultural expert dedicates sabbatical year to training farmers in Southeast Asia',
      category: 'People',
      date: '2024-12-15',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop',
      slug: 'volunteer-spotlight-sarah-chen',
    },
  ];

  const categories = ['All', 'Impact Story', 'Announcements', 'Stories', 'Reports', 'Innovation', 'People'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-secondary-600 to-secondary-800 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              {t('title')}
            </h1>
            <p className="text-xl text-secondary-100">
              Stories of impact, innovation, and hope from communities around the world
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-96 lg:h-auto">
                <img
                  src={newsArticles[0].image}
                  alt={newsArticles[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-primary-600 font-semibold text-sm">{newsArticles[0].category}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-600 text-sm">{newsArticles[0].date}</span>
                </div>
                <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
                  {newsArticles[0].title}
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  {newsArticles[0].excerpt}
                </p>
                <div>
                  <Link
                    href={`/${locale}/news/${newsArticles[0].slug}`}
                    className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors"
                  >
                    {t('readMore')} →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="container-custom py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              className="px-6 py-2 rounded-full border-2 border-gray-300 text-gray-700 hover:border-primary-600 hover:text-primary-600 hover:bg-primary-50 transition-all font-medium"
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* News Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.slice(1).map((article) => (
              <Card key={article.id} hover>
                <CardImage src={article.image} alt={article.title} />
                <CardContent>
                  <div className="flex items-center space-x-3 mb-3 text-sm">
                    <span className="text-primary-600 font-semibold">{article.category}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600">{article.date}</span>
                  </div>
                  <CardTitle>{article.title}</CardTitle>
                  <CardDescription className="mb-4">{article.excerpt}</CardDescription>
                  <Link
                    href={`/${locale}/news/${article.slug}`}
                    className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors"
                  >
                    {t('readMore')} →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-white border-2 border-gray-300 rounded-full font-semibold text-gray-700 hover:border-primary-600 hover:text-primary-600 hover:bg-primary-50 transition-all">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-display font-bold mb-4">
              Stay Updated
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Subscribe to our newsletter to receive the latest news, stories, and updates directly to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-300"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-primary-600 font-semibold rounded-full hover:bg-primary-50 transition-colors whitespace-nowrap"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
