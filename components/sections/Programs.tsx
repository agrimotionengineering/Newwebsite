'use client';

import { useTranslations, useLocale } from 'next-intl';
import Card, { CardContent, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { FaSeedling, FaHandHoldingHeart, FaGraduationCap, FaTractor } from 'react-icons/fa';

export default function Programs() {
  const t = useTranslations('programs');
  const locale = useLocale();

  const programs = [
    {
      icon: FaSeedling,
      title: t('sustainable.title'),
      description: t('sustainable.description'),
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: FaHandHoldingHeart,
      title: t('distribution.title'),
      description: t('distribution.description'),
      color: 'bg-red-100 text-red-600',
    },
    {
      icon: FaGraduationCap,
      title: t('education.title'),
      description: t('education.description'),
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: FaTractor,
      title: t('support.title'),
      description: t('support.description'),
      color: 'bg-orange-100 text-orange-600',
    },
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive approach to fighting hunger through multiple interconnected programs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program) => (
            <Card key={program.title} hover>
              <CardContent className="text-center h-full flex flex-col">
                <div className={`w-16 h-16 ${program.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <program.icon className="w-8 h-8" />
                </div>
                <CardTitle>{program.title}</CardTitle>
                <CardDescription className="flex-grow">{program.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href={`/${locale}/programs`} size="lg">
            Explore All Programs
          </Button>
        </div>
      </div>
    </section>
  );
}
