import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  MapPin,
  Clock,
  Trophy,
  Phone,
  Mail,
  ExternalLink,
  ZoomIn,
  X,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import {
  ORG_NAME,
  GREGG_TRIBUTE,
  VENMO_URL,
  VENMO_HANDLE,
  FACEBOOK_URL,
  GOLF_OUTING_EVENT_FLYER,
  GOLF_OUTING_SPONSOR_FLYER,
} from '../lib/org';

type EventTab = 'overview' | 'sponsorships' | 'flyers';

const SCHEDULE = [
  { time: '8:00 AM', label: 'Check-in' },
  { time: '8:40 AM', label: 'Welcome & Rules' },
  { time: '9:00 AM', label: 'Shotgun Start' },
  { time: '9:00 AM – 2:00 PM', label: 'Silent Auction' },
  { time: '2:30 PM', label: 'Awards Ceremony' },
];

const SPONSORSHIP_TIERS = [
  {
    name: 'Presenting Sponsor',
    price: '$5,000',
    benefits: [
      'Top billing as a presenting sponsor',
      'Recognition during event remarks and two minutes of speaking time',
      'Prominent logo placement on event signage and program',
      'XL T-Box logo signage — hole choice',
      'Digital colored logo signage in golf cart',
      'Social media recognition',
      'Two complimentary foursomes',
    ],
  },
  {
    name: 'Lunch Sponsor',
    price: '$2,500',
    benefits: [
      'Logo recognition at the lunch area pickup',
      'Recognition during event remarks',
      'Logo inclusion on event signage and program',
      'XL T-Box logo signage',
      'Digital colored logo signage in golf cart',
      'Social media recognition',
      'One complimentary foursome',
    ],
  },
  {
    name: 'Goose Sponsor',
    price: '$2,500',
    benefits: [
      'Logo recognition at beverage station',
      'Recognition during event remarks',
      'Logo inclusion on event signage and program',
      'XL T-Box signage',
      'Digital colored logo signage in golf cart',
      'Social media recognition',
      'One complimentary foursome',
    ],
  },
  {
    name: 'Voice of Hope Sponsor',
    price: '$1,500',
    benefits: [
      'Recognition during event remarks',
      'Logo inclusion on event signage and program',
      'T-Box logo signage',
      'Digital colored logo signage in golf cart',
      'Social media recognition',
      'Two complimentary golfers',
    ],
  },
  {
    name: 'Hole-in-One Sponsor',
    price: '$1,000',
    benefits: [
      'Opportunity to engage with golfers at hole',
      'Recognition during event remarks',
      'Logo inclusion on event signage and program',
      'T-Box logo signage at hole',
      'Digital colored logo signage in golf cart',
      'Two complimentary golfers',
    ],
  },
  {
    name: 'Scholarship Sponsor',
    price: '$500',
    benefits: [
      'Logo inclusion on event signage and program',
      'T-Box logo signage on one hole',
    ],
  },
  {
    name: 'T-Box Sponsor',
    price: '$150',
    benefits: [
      'Name inclusion in program',
      'T-Box logo signage on one hole',
    ],
  },
  {
    name: 'Silent Auction, Swag Bag Items & Tournament Prizes',
    price: 'In-Kind',
    benefits: ['Name inclusion in program'],
  },
];

const FLYERS = [
  {
    src: GOLF_OUTING_EVENT_FLYER,
    title: 'Event Details & Registration Flyer',
    caption:
      'Schedule of events, 4-person scramble details, pricing, prizes, and payment info.',
  },
  {
    src: GOLF_OUTING_SPONSOR_FLYER,
    title: 'Sponsorship Opportunities Flyer',
    caption:
      'Complete breakdown of sponsorship tiers from T-Box Sponsor to Presenting Sponsor.',
  },
];

export default function Events() {
  const [activeTab, setActiveTab] = useState<EventTab>('overview');
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <p className="text-xs font-semibold text-stone-500 tracking-wide mb-3">
            Community Gatherings &amp; Networking · {ORG_NAME}
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-black mb-5 leading-tight text-balance">
            Community Events
          </h1>
          <p className="text-lg text-stone-600 leading-relaxed">
            Our events bring neighbors, friends, families, and local partners together in the spirit of connection—building a stronger community while funding mental health support and student scholarships.
          </p>
        </motion.div>

        {/* Featured Past Event Card */}
        <section className="rounded-2xl border border-stone-200 overflow-hidden bg-[#FAFAF9] mb-16">
          {/* Dark Event Marquee Header */}
          <div className="bg-black text-white p-8 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#FFCD00] tracking-wide mb-4">
              <span>Past Event</span>
              <span aria-hidden="true">·</span>
              <span>Benefiting {ORG_NAME}</span>
              <span aria-hidden="true">·</span>
              <span>4-Person Scramble</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-tight mb-4 text-balance">
                  The Gregg Bentler Memorial Golf Outing
                </h2>
                <p className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                  {GREGG_TRIBUTE}
                </p>
              </div>

              <div className="lg:col-span-4 space-y-2.5 text-sm text-stone-200 lg:border-l lg:border-white/15 lg:pl-8">
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#FFCD00] shrink-0 mt-0.5" />
                  <span className="font-semibold text-white">October 2, 2026</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FFCD00] shrink-0 mt-0.5" />
                  <span>
                    Brown Deer Golf Club
                    <br />
                    <span className="text-stone-400">
                      1900 Country Club Drive, Coralville, Iowa
                    </span>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#FFCD00] shrink-0 mt-0.5" />
                  <span>8:00 AM Check-in · 9:00 AM Shotgun Start</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Section Switcher */}
          <div className="px-6 sm:px-10 pt-6 border-b border-stone-200 bg-white">
            <div
              role="tablist"
              aria-label="Golf outing information sections"
              className="flex flex-wrap gap-2 pb-4"
            >
              {(
                [
                  { id: 'overview', label: 'Event Overview & Schedule' },
                  { id: 'sponsorships', label: 'Sponsorship Opportunities' },
                  { id: 'flyers', label: 'Official Flyers (2)' },
                ] as const
              ).map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'bg-black text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-black'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panel Content */}
          <div className="p-6 sm:p-10 bg-white">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left: Schedule & Included Details */}
                <div className="lg:col-span-7 space-y-10">
                  <div>
                    <h3 className="text-2xl font-serif text-black mb-5">
                      Schedule of Events
                    </h3>
                    <dl className="divide-y divide-stone-200 border-y border-stone-200">
                      {SCHEDULE.map((item) => (
                        <div
                          key={item.label}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                        >
                          <dt className="text-sm font-semibold text-black tabular-nums">
                            {item.time}
                          </dt>
                          <dd className="text-sm text-stone-700">{item.label}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-serif text-black mb-3">
                        Format &amp; What Was Included
                      </h3>
                      <p className="text-sm text-stone-700 leading-relaxed mb-3">
                        <strong>4-Person Scramble</strong> including 18 holes of golf &amp; cart, lunch &amp; beverages, swag bag, and awards ceremony.
                      </p>
                      <ul className="space-y-2 text-sm text-stone-600">
                        <li>
                          Registration: <strong className="text-black tabular-nums">$200</strong> per person (<span className="tabular-nums">$180</span> early bird by 9/1)
                        </li>
                        <li>Registration deadline: September 25, 2026</li>
                        <li>
                          Optional 4 mulligans: <strong className="text-black tabular-nums">$20</strong> per team
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xl font-serif text-black mb-3 flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-black shrink-0" />
                        Tournament Prizes
                      </h3>
                      <ul className="space-y-2 text-sm text-stone-700">
                        <li>Top 3 per 3 flights</li>
                        <li>Closest to the Pin</li>
                        <li>Longest Drives</li>
                        <li>Longest Putt</li>
                        <li>Hole in One</li>
                      </ul>
                    </div>
                  </div>

                  {/* Registration Payment & Contacts from Flyer */}
                  <div className="pt-8 border-t border-stone-200">
                    <h3 className="text-xl font-serif text-black mb-4">
                      Outing Payment &amp; Contacts
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-stone-700">
                      <div className="bg-[#FAFAF9] p-5 rounded-xl border border-stone-200 space-y-2">
                        <p className="font-semibold text-black">
                          Checks &amp; Venmo
                        </p>
                        <p className="leading-relaxed">
                          Checks payable to <strong>{ORG_NAME}</strong> — given to Joyce Rossie, Ray Galindo, David Gallagher, Creed Heislkov, or mailed to J Rossie, 614 Grant St., Iowa City, IA 52240.
                        </p>
                        <p className="pt-1">
                          Venmo:{' '}
                          <a
                            href={VENMO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-black underline underline-offset-4 hover:text-stone-600"
                          >
                            {VENMO_HANDLE}
                          </a>
                        </p>
                      </div>

                      <div className="bg-[#FAFAF9] p-5 rounded-xl border border-stone-200 space-y-3">
                        <p className="font-semibold text-black">
                          Event &amp; Sponsorship Contacts
                        </p>
                        <div>
                          <p className="text-xs text-stone-500">Event Questions</p>
                          <p className="font-medium text-black">Ray Galindo</p>
                          <a
                            href="tel:3193302435"
                            className="inline-flex items-center gap-1.5 text-stone-700 hover:text-black underline underline-offset-2 tabular-nums"
                          >
                            <Phone className="w-3.5 h-3.5" /> 319-330-2435
                          </a>
                        </div>
                        <div className="pt-1 border-t border-stone-200">
                          <p className="text-xs text-stone-500">Sponsorship Inquiries</p>
                          <p className="font-medium text-black">Joyce Rossie</p>
                          <div className="flex flex-col gap-1 mt-0.5">
                            <a
                              href="tel:3193304841"
                              className="inline-flex items-center gap-1.5 text-stone-700 hover:text-black underline underline-offset-2 tabular-nums"
                            >
                              <Phone className="w-3.5 h-3.5" /> 319-330-4841
                            </a>
                            <a
                              href="mailto:jrossie614@gmail.com"
                              className="inline-flex items-center gap-1.5 text-stone-700 hover:text-black underline underline-offset-2"
                            >
                              <Mail className="w-3.5 h-3.5" /> jrossie614@gmail.com
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Quick Preview of Both Official Flyers */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-serif text-black">
                      Official Outing Flyers
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('flyers')}
                      className="text-xs font-semibold text-black underline underline-offset-4 hover:text-stone-600"
                    >
                      View full gallery
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                    {FLYERS.map((flyer) => (
                      <figure
                        key={flyer.title}
                        className="group rounded-xl overflow-hidden border border-stone-200 bg-[#FAFAF9]"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxImage({
                              src: flyer.src,
                              title: flyer.title,
                            })
                          }
                          className="relative block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                        >
                          <img
                            src={flyer.src}
                            alt={flyer.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-auto object-cover"
                          />
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-black/80 text-white text-xs font-medium px-3 py-1.5 rounded-lg opacity-90 group-hover:opacity-100 transition-opacity">
                            <ZoomIn className="w-3.5 h-3.5" />
                            Enlarge
                          </span>
                        </button>
                        <figcaption className="p-3.5 text-xs text-stone-600 border-t border-stone-200">
                          <span className="font-semibold text-black block mb-0.5">
                            {flyer.title}
                          </span>
                          {flyer.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'sponsorships' && (
              <div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                  <div>
                    <h3 className="text-2xl font-serif text-black mb-2">
                      Sponsorship Opportunities
                    </h3>
                    <p className="text-sm text-stone-600 max-w-2xl">
                      Thank you to all sponsors and partners who make The Gregg Bentler Memorial Golf Outing possible. Interested in sponsoring a future outing? Reach out to Joyce Rossie.
                    </p>
                  </div>
                  <div className="text-sm bg-[#FAFAF9] border border-stone-200 rounded-xl px-4 py-3 shrink-0">
                    <p className="text-xs text-stone-500">Sponsorship Contact</p>
                    <p className="font-semibold text-black">Joyce Rossie</p>
                    <p className="text-xs text-stone-700 mt-0.5 tabular-nums">
                      <a href="tel:3193304841" className="hover:underline">
                        319-330-4841
                      </a>{' '}
                      ·{' '}
                      <a
                        href="mailto:jrossie614@gmail.com"
                        className="hover:underline"
                      >
                        jrossie614@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {SPONSORSHIP_TIERS.map((tier) => (
                    <div
                      key={tier.name}
                      className="rounded-xl border border-stone-200 bg-[#FAFAF9] p-6 flex flex-col"
                    >
                      <p className="text-2xl font-serif font-bold text-black tabular-nums mb-1">
                        {tier.price}
                      </p>
                      <h4 className="text-base font-semibold text-black font-sans mb-4 pb-3 border-b border-stone-200">
                        {tier.name}
                      </h4>
                      <ul className="space-y-2 text-xs text-stone-700 leading-relaxed flex-grow">
                        {tier.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="text-stone-400 select-none"
                            >
                              •
                            </span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'flyers' && (
              <div>
                <p className="text-sm text-stone-600 mb-6">
                  Click either official flyer to view full-screen.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {FLYERS.map((flyer) => (
                    <figure
                      key={flyer.title}
                      className="rounded-xl overflow-hidden border border-stone-200 bg-[#FAFAF9]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxImage({
                            src: flyer.src,
                            title: flyer.title,
                          })
                        }
                        className="relative block w-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                      >
                        <img
                          src={flyer.src}
                          alt={flyer.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-auto object-cover"
                        />
                        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-black/85 text-white text-xs font-medium px-3.5 py-2 rounded-lg">
                          <ZoomIn className="w-4 h-4" />
                          View Full Size
                        </span>
                      </button>
                      <figcaption className="p-4 border-t border-stone-200">
                        <p className="font-semibold text-sm text-black">
                          {flyer.title}
                        </p>
                        <p className="text-xs text-stone-600 mt-1">
                          {flyer.caption}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Event Impact Note */}
          <div className="bg-[#FAFAF9] border-t border-stone-200 px-6 sm:px-10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-stone-600 max-w-2xl">
              Proceeds from the outing support community mental health initiatives and scholarships for students pursuing counseling, social work, and healing professions.
            </p>
            <Link
              to="/donate"
              className="text-xs sm:text-sm font-semibold text-black underline underline-offset-4 hover:text-stone-600 whitespace-nowrap shrink-0"
            >
              Support our scholarship fund
            </Link>
          </div>
        </section>

        {/* Stay Connected for Future Events */}
        <section className="rounded-2xl border border-stone-200 bg-[#FAFAF9] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-stone-500 mb-2">
              <Users className="w-4 h-4 text-black" />
              <span>Stay in the Network</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-black mb-3">
              Want to Know About Upcoming Gatherings &amp; Future Outings?
            </h2>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
              Follow {ORG_NAME} on Facebook for event announcements, community networking opportunities, and scholarship updates—or reach out directly to partner with us on future events.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Button
              asChild
              className="rounded-full bg-black hover:bg-[#FFCD00] text-white hover:text-black px-7 h-11 font-semibold whitespace-nowrap transition-colors"
            >
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                Follow on Facebook
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-stone-300 text-black hover:bg-white px-6 h-11 font-medium whitespace-nowrap"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </div>

      {/* Lightbox Modal for Full-Resolution Flyers */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl my-auto"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-200">
                <p className="text-sm font-semibold text-black">
                  {lightboxImage.title}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  aria-label="Close flyer preview"
                  className="p-1.5 rounded-lg text-stone-600 hover:text-black hover:bg-stone-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="max-h-[82vh] overflow-y-auto bg-stone-100">
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
