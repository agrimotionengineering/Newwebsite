'use client';

import { useTranslations } from 'next-intl';
import { FaHeart, FaLeaf, FaHandsHelping } from 'react-icons/fa';

export default function Mission() {
  const t = useTranslations('mission');

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-700 mb-4">
            {t('description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1594735782129-570538b1b65e?w=800&h=600&fit=crop"
              alt="Helping communities"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center">
                <FaHeart className="w-7 h-7 text-primary-600" />
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                  {t('vision')}
                </h3>
                <p className="text-gray-600">
                  {t('approach')}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-14 h-14 bg-secondary-100 rounded-full flex items-center justify-center">
                <FaLeaf className="w-7 h-7 text-secondary-600" />
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                  Sustainable Impact
                </h3>
                <p className="text-gray-600">
                  We focus on long-term solutions that empower communities to become self-sufficient and resilient.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center">
                <FaHandsHelping className="w-7 h-7 text-orange-600" />
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                  Community First
                </h3>
                <p className="text-gray-600">
                  We work hand-in-hand with local communities, respecting their knowledge and empowering their leadership.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
