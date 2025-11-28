'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Button from '@/components/ui/Button';
import { FaHeart, FaShieldAlt, FaCheckCircle } from 'react-icons/fa';

export default function DonatePage() {
  const t = useTranslations('donate');
  const [frequency, setFrequency] = useState<'monthly' | 'oneTime'>('monthly');
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');

  const presetAmounts = [25, 50, 100, 250, 500, 1000];

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    // Integration with payment provider (Stripe, PayPal, etc.) would go here
    alert(`Processing donation of $${customAmount || amount} (${frequency})`);
  };

  const impact = [
    { amount: 25, description: 'Provides seeds and tools for one farmer' },
    { amount: 50, description: 'Feeds a family of 5 for one month' },
    { amount: 100, description: 'Trains 10 farmers in sustainable agriculture' },
    { amount: 250, description: 'Provides nutrition education for a community' },
    { amount: 500, description: 'Builds a water well for a village' },
    { amount: 1000, description: 'Establishes a community food program' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <FaHeart className="w-16 h-16 mx-auto mb-6 text-primary-200" />
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              {t('title')}
            </h1>
            <p className="text-xl text-primary-100">
              {t('subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <form onSubmit={handleDonate}>
                  {/* Frequency Selection */}
                  <div className="mb-8">
                    <label className="block text-gray-700 font-semibold mb-4">Donation Frequency</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setFrequency('monthly')}
                        className={`p-4 rounded-lg border-2 font-semibold transition-all ${
                          frequency === 'monthly'
                            ? 'border-primary-600 bg-primary-50 text-primary-700'
                            : 'border-gray-300 text-gray-700 hover:border-gray-400'
                        }`}
                      >
                        {t('monthly')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setFrequency('oneTime')}
                        className={`p-4 rounded-lg border-2 font-semibold transition-all ${
                          frequency === 'oneTime'
                            ? 'border-primary-600 bg-primary-50 text-primary-700'
                            : 'border-gray-300 text-gray-700 hover:border-gray-400'
                        }`}
                      >
                        {t('oneTime')}
                      </button>
                    </div>
                  </div>

                  {/* Amount Selection */}
                  <div className="mb-8">
                    <label className="block text-gray-700 font-semibold mb-4">{t('amount')}</label>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      {presetAmounts.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setAmount(preset);
                            setCustomAmount('');
                          }}
                          className={`p-4 rounded-lg border-2 font-semibold transition-all ${
                            amount === preset && !customAmount
                              ? 'border-primary-600 bg-primary-50 text-primary-700'
                              : 'border-gray-300 text-gray-700 hover:border-gray-400'
                          }`}
                        >
                          ${preset}
                        </button>
                      ))}
                    </div>

                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold text-lg">
                        $
                      </span>
                      <input
                        type="number"
                        placeholder={t('custom')}
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
                      />
                    </div>
                  </div>

                  {/* Personal Info */}
                  <div className="mb-8 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="First Name"
                        required
                        className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="Last Name"
                        required
                        className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" fullWidth size="lg">
                    {t('button')} - ${customAmount || amount}
                  </Button>

                  <div className="mt-4 flex items-center justify-center text-sm text-gray-600">
                    <FaShieldAlt className="mr-2" />
                    {t('secure')}
                  </div>
                </form>
              </div>
            </div>

            {/* Impact Sidebar */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-2xl p-6">
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">Your Impact</h3>
                <div className="space-y-4">
                  {impact.map((item) => (
                    <div
                      key={item.amount}
                      className={`p-4 rounded-lg ${
                        (customAmount ? parseInt(customAmount) : amount) >= item.amount
                          ? 'bg-white shadow-md'
                          : 'bg-white/50'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <FaCheckCircle
                          className={`w-5 h-5 mt-1 flex-shrink-0 ${
                            (customAmount ? parseInt(customAmount) : amount) >= item.amount
                              ? 'text-secondary-600'
                              : 'text-gray-400'
                          }`}
                        />
                        <div>
                          <div className="font-bold text-gray-900">${item.amount}</div>
                          <div className="text-sm text-gray-700">{item.description}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-900 text-white rounded-2xl p-6">
                <h3 className="text-xl font-display font-bold mb-3">Tax Deductible</h3>
                <p className="text-gray-300 text-sm">
                  Project Wheat and Rice is a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the fullest extent allowed by law.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Donate Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-8">
              Why Your Donation Matters
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-5xl font-bold text-primary-600 mb-2">93%</div>
                <p className="text-gray-700">of your donation goes directly to programs</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-primary-600 mb-2">$1</div>
                <p className="text-gray-700">provides 4 meals to families in need</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-primary-600 mb-2">100%</div>
                <p className="text-gray-700">transparency in how we use your funds</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
