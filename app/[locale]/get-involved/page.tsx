'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Card, { CardContent, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { FaHandsHelping, FaHandshake, FaDollarSign, FaBuilding, FaUsers, FaGlobe } from 'react-icons/fa';

export default function GetInvolvedPage() {
  const t = useTranslations('getInvolved');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
  });

  const opportunities = [
    {
      icon: FaHandsHelping,
      title: t('volunteer.title'),
      description: t('volunteer.description'),
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: FaHandshake,
      title: t('partner.title'),
      description: t('partner.description'),
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: FaDollarSign,
      title: t('fundraise.title'),
      description: t('fundraise.description'),
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: FaBuilding,
      title: t('corporate.title'),
      description: t('corporate.description'),
      color: 'bg-orange-100 text-orange-600',
    },
  ];

  const volunteerRoles = [
    {
      title: 'Field Volunteers',
      description: 'Work directly with communities on agriculture, education, and health programs.',
      commitment: '3-12 months',
      location: 'International',
    },
    {
      title: 'Virtual Volunteers',
      description: 'Support our mission remotely through research, writing, design, and social media.',
      commitment: 'Flexible',
      location: 'Remote',
    },
    {
      title: 'Event Volunteers',
      description: 'Help organize and run fundraising events, awareness campaigns, and community outreach.',
      commitment: 'Event-based',
      location: 'Local',
    },
    {
      title: 'Professional Services',
      description: 'Offer your expertise in law, accounting, marketing, IT, or other professional fields.',
      commitment: 'Project-based',
      location: 'Remote/Local',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your interest! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', interest: '', message: '' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              {t('title')}
            </h1>
            <p className="text-xl text-blue-100">
              There are many ways to support our mission. Find the perfect way for you to make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {opportunities.map((opportunity) => (
              <Card key={opportunity.title} hover>
                <CardContent className="text-center h-full flex flex-col">
                  <div className={`w-16 h-16 ${opportunity.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <opportunity.icon className="w-8 h-8" />
                  </div>
                  <CardTitle>{opportunity.title}</CardTitle>
                  <CardDescription className="flex-grow">{opportunity.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Roles */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              Volunteer Opportunities
            </h2>
            <p className="text-xl text-gray-600">
              Choose a role that matches your skills and availability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {volunteerRoles.map((role) => (
              <div key={role.title} className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow">
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-3">{role.title}</h3>
                <p className="text-gray-600 mb-4">{role.description}</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-700">Commitment:</span>
                    <span className="text-gray-600">{role.commitment}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-700">Location:</span>
                    <span className="text-gray-600">{role.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
                Express Your Interest
              </h2>
              <p className="text-xl text-gray-600">
                Fill out the form below and we'll get in touch with you about opportunities
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Area of Interest *</label>
                  <select
                    required
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select an option</option>
                    <option value="volunteer">Volunteering</option>
                    <option value="partner">Partnership</option>
                    <option value="fundraise">Fundraising</option>
                    <option value="corporate">Corporate Giving</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Tell us about yourself *</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Share your skills, experience, and why you want to get involved..."
                  />
                </div>

                <Button type="submit" fullWidth size="lg">
                  Submit Application
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="section-padding bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold mb-4">
              Join Our Global Community
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <FaUsers className="w-12 h-12 mx-auto mb-4 text-primary-200" />
              <div className="text-4xl font-bold mb-2">5,000+</div>
              <div className="text-primary-100">Active Volunteers</div>
            </div>
            <div className="text-center">
              <FaGlobe className="w-12 h-12 mx-auto mb-4 text-primary-200" />
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-primary-100">Countries Represented</div>
            </div>
            <div className="text-center">
              <FaHandshake className="w-12 h-12 mx-auto mb-4 text-primary-200" />
              <div className="text-4xl font-bold mb-2">200+</div>
              <div className="text-primary-100">Partner Organizations</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
