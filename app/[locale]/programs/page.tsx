import { useTranslations } from 'next-intl';
import Card, { CardContent, CardTitle, CardDescription, CardImage } from '@/components/ui/Card';
import { FaSeedling, FaHandHoldingHeart, FaGraduationCap, FaTractor, FaWater, FaHeartbeat } from 'react-icons/fa';

export default function ProgramsPage() {
  const t = useTranslations('programs');

  const programs = [
    {
      title: t('sustainable.title'),
      description: t('sustainable.description'),
      icon: FaSeedling,
      image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&h=400&fit=crop',
      details: [
        'Training in modern farming techniques',
        'Access to improved seeds and fertilizers',
        'Climate-smart agriculture practices',
        'Soil conservation and water management',
      ],
    },
    {
      title: t('distribution.title'),
      description: t('distribution.description'),
      icon: FaHandHoldingHeart,
      image: 'https://images.unsplash.com/photo-1593113646773-028c87088e2d?w=600&h=400&fit=crop',
      details: [
        'Emergency food relief',
        'School feeding programs',
        'Food vouchers and cash transfers',
        'Mobile food distribution units',
      ],
    },
    {
      title: t('education.title'),
      description: t('education.description'),
      icon: FaGraduationCap,
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop',
      details: [
        'Nutrition workshops',
        'Cooking demonstrations',
        'Health and hygiene education',
        'Community nutrition gardens',
      ],
    },
    {
      title: t('support.title'),
      description: t('support.description'),
      icon: FaTractor,
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=600&h=400&fit=crop',
      details: [
        'Microloans for farmers',
        'Agricultural equipment provision',
        'Market access support',
        'Farmer cooperatives development',
      ],
    },
    {
      title: 'Water & Irrigation',
      description: 'Providing access to clean water and efficient irrigation systems for sustainable agriculture.',
      icon: FaWater,
      image: 'https://images.unsplash.com/photo-1589395937658-0a7e641ce7a6?w=600&h=400&fit=crop',
      details: [
        'Well construction and rehabilitation',
        'Drip irrigation systems',
        'Rainwater harvesting',
        'Water quality testing',
      ],
    },
    {
      title: 'Health & Wellness',
      description: 'Addressing malnutrition through healthcare support and wellness programs.',
      icon: FaHeartbeat,
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop',
      details: [
        'Mobile health clinics',
        'Vitamin supplementation',
        'Maternal and child nutrition',
        'Disease prevention programs',
      ],
    },
  ];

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
              Comprehensive solutions addressing hunger from multiple angles, creating lasting change in communities worldwide
            </p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {programs.map((program, index) => (
              <Card key={program.title} hover>
                <CardImage src={program.image} alt={program.title} />
                <CardContent>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <program.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <CardTitle>{program.title}</CardTitle>
                  </div>
                  <CardDescription className="mb-4">{program.description}</CardDescription>

                  <div className="border-t pt-4 mt-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Components:</h4>
                    <ul className="space-y-2">
                      {program.details.map((detail, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-primary-600 mr-2">•</span>
                          <span className="text-gray-600">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
              Creating Lasting Impact
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Our programs are designed to work together, creating a comprehensive ecosystem that addresses
              the root causes of hunger and malnutrition. By combining immediate relief with long-term
              sustainable solutions, we help communities build resilience and achieve food security.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl font-bold text-primary-600 mb-2">85%</div>
                <div className="text-gray-700">of families achieve food security within 2 years</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl font-bold text-secondary-600 mb-2">3x</div>
                <div className="text-gray-700">average increase in crop yields after training</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl font-bold text-orange-600 mb-2">95%</div>
                <div className="text-gray-700">of communities maintain programs independently</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
