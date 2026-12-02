import { motion } from 'motion/react';
import { Phone, MapPin, Search, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Input } from '../components/ui/input';
import { ORG_NAME } from '../lib/org';

const resourcesData = [
  {
    id: 1,
    name: '988 Suicide & Crisis Lifeline',
    category: 'Crisis Support',
    location: 'Online/Remote',
    description:
      '24/7, free and confidential support for people in distress, prevention, and crisis resources.',
    contact: 'Call or text 988',
    tel: '988',
    sms: '988',
    link: 'https://988lifeline.org/',
  },
  {
    id: 2,
    name: 'Crisis Text Line',
    category: 'Crisis Support',
    location: 'Online/Remote',
    description:
      'Text HOME to 741741 to connect with a volunteer Crisis Counselor 24/7.',
    contact: 'Text HOME to 741741',
    sms: '741741',
    smsBody: 'HOME',
    link: 'https://www.crisistextline.org/',
  },
  {
    id: 3,
    name: 'University Counseling Services',
    category: 'Counseling Services',
    location: 'Iowa City',
    description: 'Confidential mental health services for enrolled students.',
    contact: 'Call:',
    tel: '+13193357294',
  },
  {
    id: 4,
    name: 'CommUnity Crisis Services',
    category: 'Crisis Support',
    location: 'Iowa City',
    description:
      'Local crisis intervention, food bank, and basic needs support.',
    contact: 'Call:',
    tel: '+18553254296',
  },
  {
    id: 5,
    name: 'NAMI Johnson County',
    category: 'Support Groups',
    location: 'Iowa City',
    description:
      'Support groups and education for individuals with mental illness and their families.',
    link: 'https://namijc.org',
  },
  {
    id: 6,
    name: 'Headspace',
    category: 'Online Tools',
    location: 'Online/Remote',
    description:
      'Meditation and mindfulness app to help with stress and anxiety.',
    contact: 'App Store / Google Play',
    link: 'https://www.headspace.com/',
  },
];

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');

  const categories = [
    'All',
    'Crisis Support',
    'Counseling Services',
    'Support Groups',
    'Online Tools',
  ];
  const locations = ['All', 'Iowa City', 'Online/Remote'];

  const filteredResources = resourcesData.filter((resource) => {
    const matchesSearch =
      resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === 'All' || resource.category === categoryFilter;
    const matchesLocation =
      locationFilter === 'All' || resource.location === locationFilter;
    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mb-14"
      >
        <p className="text-xs font-semibold text-stone-500 tracking-wide mb-3">
          Education &amp; Service · {ORG_NAME}
        </p>
        <h1 className="text-4xl md:text-5xl font-serif text-black mb-5 leading-tight">
          Mental Health Resources
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          We believe that no one should face mental health challenges alone. Explore immediate crisis lines, local Iowa City counseling, and community connections.
        </p>
      </motion.div>

      {/* Immediate Help — Always visible at top */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="bg-red-50/80 p-6 sm:p-8 rounded-2xl border border-red-200 mb-16"
      >
        <p className="text-xs font-semibold text-red-800 tracking-wide mb-4">
          Immediate 24/7 Support
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-red-100">
            <h2 className="font-sans font-bold text-lg text-black mb-1.5">
              988 Suicide &amp; Crisis Lifeline
            </h2>
            <p className="text-sm text-stone-600 mb-4">
              Call or text 988 anytime, 24/7. Free and confidential.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <a
                href="tel:988"
                className="text-red-700 font-semibold hover:underline inline-flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4" /> Call 988
              </a>
              <a
                href="sms:988"
                className="text-red-700 font-semibold hover:underline"
              >
                Text 988
              </a>
              <a
                href="https://988lifeline.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-600 hover:text-black font-medium hover:underline inline-flex items-center gap-1 ml-auto"
              >
                Website <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-red-100">
            <h2 className="font-sans font-bold text-lg text-black mb-1.5">
              Crisis Text Line
            </h2>
            <p className="text-sm text-stone-600 mb-4">
              Text HOME to 741741 to connect with a volunteer Crisis Counselor.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <a
                href="sms:741741?body=HOME"
                className="text-red-700 font-semibold hover:underline"
              >
                Text HOME to 741741
              </a>
              <a
                href="https://www.crisistextline.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-600 hover:text-black font-medium hover:underline inline-flex items-center gap-1 ml-auto"
              >
                Website <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Interactive Resource Finder */}
      <div>
        <div className="mb-8">
          <h2 className="text-3xl font-serif text-black mb-5">
            Resource Directory
          </h2>

          <div className="bg-[#FAFAF9] p-4 sm:p-5 rounded-2xl border border-stone-200 flex flex-col md:flex-row gap-3">
            <div className="relative flex-grow">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
              <Input
                placeholder="Search resources..."
                aria-label="Search mental health resources"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white border-stone-200 focus-visible:ring-black rounded-xl"
              />
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="flex-1 md:w-48 h-10 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-black"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
              <select
                aria-label="Filter by location"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="flex-1 md:w-48 h-10 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-black"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc === 'All' ? 'All Locations' : loc}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <div
              key={resource.id}
              className="bg-white p-6 rounded-2xl border border-stone-200 flex flex-col"
            >
              <div className="flex items-center gap-2 text-xs text-stone-500 mb-3">
                <span className="font-semibold text-stone-700">
                  {resource.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {resource.location}
                </span>
              </div>
              <h3 className="text-xl font-serif text-black mb-2">
                {resource.name}
              </h3>
              <p className="text-stone-600 text-sm mb-6 flex-grow leading-relaxed">
                {resource.description}
              </p>

              <div className="mt-auto pt-4 border-t border-stone-100 space-y-2.5">
                {resource.tel ? (
                  <a
                    href={`tel:${resource.tel}`}
                    className="text-black font-semibold text-sm hover:underline inline-flex items-center gap-2 tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {resource.contact === 'Call:'
                      ? `Call ${resource.tel}`
                      : resource.contact}
                  </a>
                ) : (
                  resource.contact && (
                    <p className="text-black font-medium text-sm">
                      {resource.contact}
                    </p>
                  )
                )}

                <div className="flex flex-wrap gap-4">
                  {resource.sms && (
                    <a
                      href={`sms:${resource.sms}${
                        resource.smsBody
                          ? `?body=${encodeURIComponent(resource.smsBody)}`
                          : ''
                      }`}
                      className="text-black text-sm font-semibold underline underline-offset-4 hover:text-stone-600"
                    >
                      Send Text
                    </a>
                  )}

                  {resource.link && (
                    <a
                      href={resource.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-black text-sm font-semibold underline underline-offset-4 hover:text-stone-600 inline-flex items-center gap-1"
                    >
                      Visit Website <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredResources.length === 0 && (
            <div className="col-span-full text-center py-12 bg-[#FAFAF9] rounded-2xl border border-stone-200">
              <p className="text-stone-600">
                No resources found matching your criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('All');
                  setLocationFilter('All');
                }}
                className="mt-3 text-sm font-semibold text-black underline underline-offset-4 hover:text-stone-600"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}