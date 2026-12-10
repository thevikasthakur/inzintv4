'use client';

import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Github,
  ArrowRight,
  Award,
  Globe,
} from 'lucide-react';
import Link from 'next/link';
import { company as companyProfile } from '@/data/company';

// Offices come from the company profile so every page shows the same three locations.
const offices = companyProfile.contact.locations;

const services = [
  { name: 'AI Consulting', href: '/inzint-ai/ai-tech-solutions/ai-consulting-services' },
  { name: 'Generative AI Development', href: '/inzint-ai/ai-tech-solutions/generative-ai-development-company' },
  { name: 'AI Agent Development', href: '/inzint-ai/ai-tech-solutions/ai-agent-development' },
  { name: 'Machine Learning', href: '/inzint-ai/ai-tech-solutions/machine-learning-development' },
  { name: 'Mobile Apps (React Native)', href: '/services/product-development/mobile-app-development' },
  { name: 'Web Development', href: '/services/product-development/web-development' },
  { name: 'Cloud & DevOps', href: '/services/digital-transformation/cloud-services' },
  { name: 'Maintenance & Support', href: '/services/it-managed-services/maintenance-support' },
];

// Inzint's own products. External, followed links (no nofollow), rendered on the server.
const products = [
  { name: 'PeopleParity ERP', href: 'https://www.peopleparity.com/' },
];

const company = [
  { name: 'About Inzint', href: '/about' },
  { name: 'Leadership', href: '/about/company/leadership' },
  { name: 'How We Work', href: '/about/company/how-we-work' },
  { name: 'Careers', href: '/about/company/careers' },
  { name: 'Support', href: '/support' },
  { name: 'Locations', href: '/about/connect/locations' },
  { name: 'Contact', href: '/contact' },
];

const industries = [
  { name: 'Healthcare', href: '/industries/healthcare-app-development' },
  { name: 'Logistics', href: '/industries/logistics-app-development' },
  { name: 'Education', href: '/industries/education-app-development' },
  { name: 'Fintech', href: '/industries/fintech-app-development' },
  { name: 'E-Commerce', href: '/industries/ecommerce-app-development' },
  { name: 'Real Estate', href: '/industries/real-estate-app-development' },
  { name: 'Travel', href: '/industries/travel-app-development' },
  { name: 'Entertainment', href: '/industries/entertainment-app-development' },
];

const resources = [
  { name: 'Case Studies', href: '/resources/tools/case-studies' },
  { name: 'Blog', href: '/blog' },
  { name: 'La Cuisine de Bernard rebuild', href: '/case-studies/la-cuisine-de-bernard-wordpress-nextjs-payload-mongodb-migration' },
  { name: 'Thotis IA re-architecture', href: '/case-studies/thotis-ai-platform-rearchitecture' },
  { name: 'App Cost Calculator', href: '/resources/tools/app-cost-calculator' },
  { name: 'Careers', href: '/about/company/careers' },
];

const socialLinks = [
  { icon: Linkedin, url: 'https://www.linkedin.com/company/inzint', label: 'LinkedIn' },
  { icon: Twitter, url: 'https://twitter.com/inzint', label: 'Twitter' },
  { icon: Github, url: 'https://github.com/inzint', label: 'GitHub' },
  { icon: Instagram, url: 'http://instagram.com/inzint.om', label: 'Instagram' },
  { icon: Youtube, url: 'https://www.youtube.com/@inzint', label: 'YouTube' },
];

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="container py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-4">Inzint</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Engineering-first software consultancy founded in 2020. We ship production-ready software:
                  AI voice bots, web/mobile apps, and cloud backends that scale. Small senior squads,
                  documented decisions, measurable outcomes.
                </p>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10">
                  <Award className="w-5 h-5 text-primary-400" />
                  <span className="text-sm">Founded 2020</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10">
                  <Globe className="w-5 h-5 text-primary-400" />
                  <span className="text-sm">India → Global</span>
                </div>
              </div>

              {/* Newsletter */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-3">Subscribe to Newsletter</h4>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary-500 transition-colors"
                  />
                  <button className="px-6 py-3 bg-primary-500 hover:bg-primary-600 rounded-lg transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-white font-semibold mb-3">Follow Us</h4>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      className="w-10 h-10 bg-white/5 hover:bg-primary-500 rounded-lg flex items-center justify-center transition-all border border-white/10 hover:border-primary-500"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Services */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <h4 className="text-white font-semibold mb-4">Services</h4>
                <ul className="space-y-3">
                  {services.map((service) => (
                    <li key={service.name}>
                      <Link
                        href={service.href}
                        className="hover:text-primary-400 transition-colors inline-block"
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Our Products (next to Services), then Company in the same column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h4 className="text-white font-semibold mb-4">Our Products</h4>
                <ul className="space-y-3">
                  {products.map((product) => (
                    <li key={product.name}>
                      <a
                        href={product.href}
                        target="_blank"
                        rel="noopener"
                        className="hover:text-primary-400 transition-colors inline-block"
                      >
                        {product.name}
                      </a>
                    </li>
                  ))}
                </ul>

                <h4 className="text-white font-semibold mb-4 mt-10">Company</h4>
                <ul className="space-y-3">
                  {company.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="hover:text-primary-400 transition-colors inline-block"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Industries */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <h4 className="text-white font-semibold mb-4">Industries</h4>
                <ul className="space-y-3">
                  {industries.map((industry) => (
                    <li key={industry.name}>
                      <Link
                        href={industry.href}
                        className="hover:text-primary-400 transition-colors inline-block"
                      >
                        {industry.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Resources */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <h4 className="text-white font-semibold mb-4">Resources</h4>
                <ul className="space-y-3">
                  {resources.map((resource) => (
                    <li key={resource.name}>
                      <Link
                        href={resource.href}
                        className="hover:text-primary-400 transition-colors inline-block"
                      >
                        {resource.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Office Locations */}
        <div className="border-t border-white/10 pt-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h4 className="text-2xl font-bold text-white mb-2">Our Offices</h4>
            <p className="text-gray-400">Noida headquarters, an office in Muscat and a US presence in Missouri</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {offices.map((office, index) => (
              <motion.div
                key={office.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white/5 rounded-xl border border-white/10 hover:border-primary-500/50 transition-all group"
              >
                <div className="mb-4">
                  <h5 className="text-white font-semibold text-lg mb-1">{office.city}</h5>
                  <p className="text-sm text-gray-500">{office.label} · {office.country}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm leading-relaxed">{office.address}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                    <a
                      href={office.phoneHref}
                      className="text-sm hover:text-primary-400 transition-colors"
                    >
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary-400 flex-shrink-0" />
                    <a
                      href={`mailto:${office.email}`}
                      className="text-sm hover:text-primary-400 transition-colors"
                    >
                      {office.email}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm text-gray-400"
            >
              © {currentYear} Inzint Private Limited. All rights reserved.
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-6 text-sm"
            >
              <Link href="/privacy-policy" className="hover:text-primary-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="hover:text-primary-400 transition-colors">
                Terms of Service
              </Link>
              <Link href="/cancellation-refund-policy" className="hover:text-primary-400 transition-colors">
                Cancellation &amp; Refund Policy
              </Link>
              <Link href="/support" className="hover:text-primary-400 transition-colors">
                Support
              </Link>
              <Link href="/sitemap.xml" className="hover:text-primary-400 transition-colors">
                Sitemap
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-sm text-gray-400"
            >
              <span>Made with</span>
              <span className="text-red-500">❤</span>
              <span>across the globe</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
        aria-label="Back to top"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </footer>
  );
}
