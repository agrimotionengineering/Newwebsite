'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tContact = useTranslations('contact.info');
  const locale = useLocale();

  const quickLinks = [
    { name: tNav('about'), href: '/about' },
    { name: tNav('programs'), href: '/programs' },
    { name: tNav('getInvolved'), href: '/get-involved' },
    { name: tNav('news'), href: '/news' },
    { name: tNav('contact'), href: '/contact' },
  ];

  const socialLinks = [
    { icon: FaFacebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FaYoutube, href: 'https://youtube.com', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-xl">
                WR
              </div>
              <div>
                <div className="text-xl font-display font-bold text-white">Project</div>
                <div className="text-sm font-display font-semibold text-primary-400">Wheat and Rice</div>
              </div>
            </div>
            <p className="text-sm text-gray-400">{t('tagline')}</p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-primary-600 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={`/${locale}${link.href}`}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-4">{tNav('contact')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm">
                <FaMapMarkerAlt className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">{tContact('address')}</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <FaPhone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <a href={`tel:${tContact('phone')}`} className="text-gray-400 hover:text-primary-400 transition-colors">
                  {tContact('phone')}
                </a>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <FaEnvelope className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <a href={`mailto:${tContact('email')}`} className="text-gray-400 hover:text-primary-400 transition-colors">
                  {tContact('email')}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-4">{t('newsletter.title')}</h3>
            <form className="space-y-3">
              <input
                type="email"
                placeholder={t('newsletter.placeholder')}
                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                {t('newsletter.button')}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">{t('copyright')}</p>
            <div className="flex space-x-6">
              <Link href={`/${locale}/privacy`} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                {t('privacy')}
              </Link>
              <Link href={`/${locale}/terms`} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                {t('terms')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
