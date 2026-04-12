import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const allEvents = [
  {
    id: 1,
    title: "Community Listening Space",
    type: "In-Person Space",
    date: "2024-04-15",
    time: "6:30 PM - 8:00 PM",
    location: "Iowa City Public Library, Room A",
    description: "A safe, structured environment to share and listen. Open to all adults in the community.",
    link: "#"
  },
  {
    id: 2,
    title: "Student Support Circle",
    type: "Online Discussion",
    date: "2024-04-18",
    time: "7:00 PM - 8:30 PM",
    location: "Virtual (Zoom)",
    description: "A dedicated online space for college students to discuss academic pressure and life transitions.",
    link: "#"
  },
  {
    id: 3,
    title: "The Power of Vulnerability with Dr. Smith",
    type: "Guest Speaker",
    date: "2024-04-22",
    time: "5:30 PM - 7:00 PM",
    location: "University of Iowa, Main Auditorium",
    description: "Join us for an inspiring talk on how opening up can build stronger, more resilient communities.",
    link: "#"
  },
  {
    id: 4,
    title: "Young Professionals Mixer & Support",
    type: "In-Person Space",
    date: "2024-04-25",
    time: "6:00 PM - 7:30 PM",
    location: "Downtown Community Center",
    description: "Connect with other young professionals navigating career stress and work-life balance.",
    link: "#"
  }
];

export default function Events() {
  const [filterType, setFilterType] = useState('All');

  const filteredEvents = filterType === 'All' 
    ? allEvents 
    : allEvents.filter(event => event.type === filterType);

  return (
    <div className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Upcoming Events</h1>
        <p className="text-xl text-stone-600 font-light leading-relaxed">
          Join us for in-person spaces, online discussions, and inspiring speaker sessions.
        </p>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {['All', 'In-Person Space', 'Online Discussion', 'Guest Speaker'].map(type => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
              filterType === type 
                ? 'bg-primary text-white' 
                : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="grid gap-6 max-w-4xl mx-auto">
        {filteredEvents.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 items-start md:items-center"
          >
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-stone-100 text-stone-600 text-xs font-semibold uppercase tracking-wider rounded-full">
                  {event.type}
                </span>
              </div>
              <h3 className="text-2xl font-serif text-stone-900 mb-3">{event.title}</h3>
              <p className="text-stone-600 mb-4">{event.description}</p>
              
              <div className="flex flex-wrap gap-4 text-sm text-stone-500">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {event.time}
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {event.location}
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-auto shrink-0">
              <Button asChild className="w-full md:w-auto rounded-full bg-primary hover:bg-primary/90 text-white px-8">
                <a href={event.link} className="flex items-center gap-2">
                  Register <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        ))}
        
        {filteredEvents.length === 0 && (
          <div className="text-center py-12 bg-stone-50 rounded-3xl border border-stone-200">
            <p className="text-stone-600">No events found for this category at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
