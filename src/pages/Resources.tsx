import { motion } from 'motion/react';
import { Phone, Heart, MapPin, Search, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Input } from '../components/ui/input';

const resourcesData = [
  {
    id: 1,
    name: "988 Suicide & Crisis Lifeline",
    category: "Crisis Support",
    location: "Online/Remote",
    description: "24/7, free and confidential support for people in distress, prevention and crisis resources.",
    contact: "Call or text 988",
    tel: "988",
    sms: "988",
    link: "https://988lifeline.org/"
  },
  {
    id: 2,
    name: "Crisis Text Line",
    category: "Crisis Support",
    location: "Online/Remote",
    description: "Text HOME to 741741 to connect with a volunteer Crisis Counselor 24/7.",
    contact: "Text HOME to 741741",
    sms: "741741",
    smsBody: "HOME",
    link: "https://www.crisistextline.org/"
  },
  {
    id: 3,
    name: "University Counseling Services",
    category: "Counseling Services",
    location: "Iowa City",
    description: "Confidential mental health services for enrolled students.",
    contact: "Call:",
    tel: "+13193357294"
  },
  {
    id: 4,
    name: "CommUnity Crisis Services",
    category: "Crisis Support",
    location: "Iowa City",
    description: "Local crisis intervention, food bank, and basic needs support.",
    contact: "Call:",
    tel: "+18553254296"
  },
  {
    id: 5,
    name: "NAMI Johnson County",
    category: "Support Groups",
    location: "Iowa City",
    description: "Support groups and education for individuals with mental illness and their families.",
    contact: "Visit:",
    link: "https://namijc.org"
  },
  {
    id: 6,
    name: "Headspace",
    category: "Online Tools",
    location: "Online/Remote",
    description: "Meditation and mindfulness app to help with stress and anxiety.",
    contact: "App Store / Google Play",
    link: "#"
  }
];

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');

  const categories = ['All', 'Crisis Support', 'Counseling Services', 'Support Groups', 'Online Tools'];
  const locations = ['All', 'Iowa City', 'Online/Remote'];

  const filteredResources = resourcesData.filter(resource => {
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || resource.category === categoryFilter;
    const matchesLocation = locationFilter === 'All' || resource.location === locationFilter;
    return matchesSearch && matchesCategory && matchesLocation;
  });

  // Separate crisis resources to always show them prominently if no filters are applied, 
  // or just let the filter handle it. Let's let the filter handle it but keep the top section static.

  return (
    <div className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Resources</h1>
        <p className="text-xl text-stone-600 font-light leading-relaxed">
          Support only matters if people can actually reach it. Find the tools and connections you need.
        </p>
      </motion.div>

      {/* Immediate Help - Always visible at top */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bg-red-50 p-8 md:p-10 rounded-3xl border border-red-100 mb-20"
      >
       <div className="grid md:grid-cols-2 gap-6">
  {/* 988 Box */}
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100/50">
    <h3 className="font-bold text-xl text-stone-900 mb-2">988 Suicide & Crisis Lifeline</h3>
    <p className="text-stone-600 mb-4">Call or text 988 anytime, 24/7. Free and confidential.</p>
    <div className="flex flex-wrap gap-4">
      <a href="tel:988" className="text-red-600 font-medium hover:underline flex items-center gap-1">
        <Phone className="w-4 h-4" /> Call 988
      </a>
      <a href="sms:988" className="text-red-600 font-medium hover:underline flex items-center gap-1">
        Text 988
      </a>
      <a href="https://988lifeline.org/" target="_blank" rel="noopener noreferrer" className="text-stone-400 font-medium hover:underline flex items-center gap-1 ml-auto text-sm">
        Website <ExternalLink className="w-3 h-3" />
      </a>
    </div>
  </div>

  {/* Crisis Text Line Box */}
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100/50">
    <h3 className="font-bold text-xl text-stone-900 mb-2">Crisis Text Line</h3>
    <p className="text-stone-600 mb-4">Text HOME to 741741 to connect with a volunteer Counselor.</p>
    <div className="flex flex-wrap gap-4">
      <a href="sms:741741?body=HOME" className="text-red-600 font-medium hover:underline flex items-center gap-1">
        Text HOME to 741741
      </a>
      <a href="https://www.crisistextline.org/" target="_blank" rel="noopener noreferrer" className="text-stone-400 font-medium hover:underline flex items-center gap-1 ml-auto text-sm">
        Website <ExternalLink className="w-3 h-3" />
      </a>
    </div>
  </div>
</div>
      </motion.div>

      {/* Interactive Resource Finder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="mb-10">
          <h2 className="text-3xl font-serif text-stone-900 mb-6">Resource Finder</h2>
          
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
              <Input 
                placeholder="Search resources..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-stone-50 border-transparent focus-visible:ring-primary rounded-xl"
              />
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="flex-1 md:w-48 h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>)}
              </select>
              <select 
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="flex-1 md:w-48 h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {locations.map(loc => <option key={loc} value={loc}>{loc === 'All' ? 'All Locations' : loc}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <div key={resource.id} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider rounded-full">
                  {resource.category}
                </span>
                <span className="flex items-center gap-1 text-stone-500 text-xs font-medium">
                  <MapPin className="w-3 h-3" /> {resource.location}
                </span>
              </div>
              <h3 className="text-xl font-serif text-stone-900 mb-2">{resource.name}</h3>
              <p className="text-stone-600 text-sm mb-6 flex-grow">{resource.description}</p>
              
              <div className="mt-auto pt-4 border-t border-stone-100">
  {/* If there is a phone number, make it a clickable link */}
  {/* Inside your .map() loop */}
{resource.tel ? (
  <a href={`tel:${resource.tel}`} className="block text-stone-900 font-medium text-sm mb-3 hover:text-primary transition-colors flex items-center gap-2">
    <Phone className="w-3 h-3" /> {resource.contact === "Call:" ? `Call ${resource.tel}` : resource.contact}
  </a>
) : (
  <p className="text-stone-900 font-medium text-sm mb-3">{resource.contact}</p>
)}

  <div className="flex gap-4">
    {/* Show SMS link if property exists */}
    {resource.sms && (
      <a 
        href={`sms:${resource.sms}${resource.smsBody ? `?body=${encodeURIComponent(resource.smsBody)}` : ''}`} 
        className="text-primary text-sm font-medium hover:underline flex items-center gap-1"
      >
        Send Text
      </a>
    )}

    {/* Show Website link if property exists */}
    {resource.link && resource.link !== '#' && (
      <a href={resource.link} target="_blank" rel="noopener noreferrer" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
        Visit Website <ExternalLink className="w-3 h-3" />
      </a>
    )}
  </div>
</div>
            </div>
          ))}
          
          {filteredResources.length === 0 && (
            <div className="col-span-full text-center py-12 bg-stone-50 rounded-2xl border border-stone-200">
              <p className="text-stone-600">No resources found matching your criteria.</p>
              <button 
                onClick={() => { setSearchTerm(''); setCategoryFilter('All'); setLocationFilter('All'); }}
                className="mt-4 text-primary font-medium hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
