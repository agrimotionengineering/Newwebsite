import { useTranslations } from 'next-intl';
import { FaEye, FaBullseye, FaUsers, FaGlobeAmericas } from 'react-icons/fa';

export default function AboutPage() {
  const t = useTranslations('mission');

  const values = [
    {
      icon: FaBullseye,
      title: 'Commitment',
      description: 'We are committed to ending global hunger through sustainable and innovative solutions.',
    },
    {
      icon: FaUsers,
      title: 'Community',
      description: 'We believe in empowering communities to take charge of their own food security.',
    },
    {
      icon: FaGlobeAmericas,
      title: 'Global Impact',
      description: 'Our work spans across continents, reaching the most vulnerable populations.',
    },
    {
      icon: FaEye,
      title: 'Transparency',
      description: 'We maintain the highest standards of accountability and transparency in all our operations.',
    },
  ];

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Executive Director',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    },
    {
      name: 'Michael Chen',
      role: 'Director of Programs',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    },
    {
      name: 'Dr. Amina Patel',
      role: 'Chief Agricultural Officer',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    },
    {
      name: 'James Williams',
      role: 'Director of Development',
      image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              About Us
            </h1>
            <p className="text-xl text-primary-100">
              {t('description')}
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-10 rounded-2xl">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-6">
                <FaEye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-lg text-gray-700">{t('vision')}</p>
            </div>

            <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 p-10 rounded-2xl">
              <div className="w-16 h-16 bg-secondary-600 rounded-full flex items-center justify-center mb-6">
                <FaBullseye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-lg text-gray-700">{t('description')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-xl font-display font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600">
              Dedicated professionals working to end global hunger
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center group">
                <div className="relative mb-4 overflow-hidden rounded-2xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-display font-bold text-gray-900">{member.name}</h3>
                <p className="text-primary-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="section-padding bg-gray-900 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-center">
              Our Story
            </h2>
            <div className="space-y-6 text-lg text-gray-300">
              <p>
                Founded in 2010, Project Wheat and Rice began as a small initiative to support farming communities
                in Southeast Asia. What started with just 10 volunteers has grown into a global movement reaching
                over 25 countries.
              </p>
              <p>
                Our founders recognized that hunger is not just about lack of food, but about sustainable agricultural
                practices, education, and community empowerment. This holistic approach has been the cornerstone of
                our success.
              </p>
              <p>
                Today, we work with thousands of partners worldwide, from local farming cooperatives to international
                organizations, all united in the mission to create a world where no one goes to bed hungry.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
