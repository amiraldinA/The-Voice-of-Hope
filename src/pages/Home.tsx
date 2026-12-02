import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import {
  Users,
  GraduationCap,
  HeartHandshake,
  ArrowRight,
  Calendar,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import {
  ORG_NAME,
  MISSION_PARAGRAPH_2,
  FACEBOOK_URL,
  GOLF_OUTING_EVENT_FLYER,
} from '../lib/org';

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-36 bg-white border-b border-stone-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm font-medium text-stone-500 tracking-wide mb-6">
            <span>{ORG_NAME}</span>
            <span className="mx-2.5" aria-hidden="true">·</span>
            <span>Iowa City, IA</span>
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif text-black tracking-tight leading-[1.08] text-balance"
          >
            No One Should Face Mental Health Challenges{' '}
            <span className="italic underline decoration-[#FFCD00] decoration-4 underline-offset-8">
              Alone.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
            className="mt-8 text-lg sm:text-xl text-stone-700 max-w-3xl mx-auto font-normal leading-relaxed"
          >
            Bringing people together through genuine community networking, mental health education, local gatherings, and scholarships that empower the next generation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: 'easeOut' }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              asChild
              size="lg"
              className="rounded-full px-9 h-13 text-base bg-black hover:bg-[#FFCD00] text-white hover:text-black w-full sm:w-auto font-semibold transition-colors whitespace-nowrap"
            >
              <Link to="/donate">Support Our Mission</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-8 h-13 text-base border-stone-300 text-black hover:bg-stone-50 w-full sm:w-auto font-medium transition-colors whitespace-nowrap"
            >
              <Link to="/events">Explore Events</Link>
            </Button>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-black px-4 py-2 transition-colors whitespace-nowrap"
            >
              <FacebookIcon className="w-4 h-4" />
              <span>Join us on Facebook</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Mission & Next Generation Band */}
      <section className="py-20 lg:py-24 bg-[#FAFAF9] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-stone-500 tracking-wide mb-3">
                Our Mission
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif text-black leading-tight text-balance">
                Building a Network of Connection, Education, and Hope
              </h2>
              <div className="w-16 h-1 bg-[#FFCD00] mt-6" />
            </div>

            <div className="lg:col-span-7 space-y-6 text-stone-700 text-lg leading-relaxed">
              <p>
                {ORG_NAME} is dedicated to supporting mental health and well-being through community connection, education, and service to those in need—rooted in the belief that no one should face mental health challenges alone.
              </p>
              <p>{MISSION_PARAGRAPH_2}</p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:underline underline-offset-4"
                >
                  Read our full mission and tribute to Gregg Bentler
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Core Pillars — Emphasizing Networking & Connections */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-semibold text-stone-500 tracking-wide mb-3">
              How We Serve
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-black leading-tight">
              Connection Is the Heart of What We Do
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col border-t border-stone-200 pt-8">
              <div className="w-11 h-11 rounded-xl bg-black text-[#FFCD00] flex items-center justify-center mb-6">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-serif text-black mb-3">
                01. Networking &amp; Community Connection
              </h3>
              <p className="text-stone-600 leading-relaxed flex-grow">
                We bring together neighbors, families, students, and local leaders through meaningful events and community networks where everyone feels seen, valued, and connected.
              </p>
            </div>

            <div className="flex flex-col border-t border-stone-200 pt-8">
              <div className="w-11 h-11 rounded-xl bg-[#FFCD00] text-black flex items-center justify-center mb-6">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-serif text-black mb-3">
                02. Education &amp; Service
              </h3>
              <p className="text-stone-600 leading-relaxed flex-grow">
                We expand awareness of mental health well-being and connect individuals and families to trusted local counselors, crisis lifelines, and community support services.
              </p>
            </div>

            <div className="flex flex-col border-t border-stone-200 pt-8">
              <div className="w-11 h-11 rounded-xl bg-stone-100 text-black border border-stone-200 flex items-center justify-center mb-6">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-serif text-black mb-3">
                03. Next-Generation Scholarships
              </h3>
              <p className="text-stone-600 leading-relaxed flex-grow">
                We invest directly in students impacted by mental health challenges and those pursuing careers in mental health, counseling, social work, and healing professions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Event Highlight — The Gregg Bentler Memorial Golf Outing */}
      <section className="py-20 lg:py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#FFCD00] tracking-wide mb-3">
                Past Event Highlight · October 2, 2026
              </p>
              <h2 className="text-3xl sm:text-5xl font-serif text-white leading-tight mb-6 text-balance">
                The Gregg Bentler Memorial Golf Outing
              </h2>
              <p className="text-stone-300 text-lg leading-relaxed mb-8 max-w-2xl">
                Our community gathered at Brown Deer Golf Club in Coralville for a 4-person scramble, silent auction, and awards ceremony honoring Gregg Bentler and raising scholarship and support funds for {ORG_NAME}.
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-stone-300 mb-10">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#FFCD00]" />
                  October 2, 2026
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FFCD00]" />
                  Brown Deer Golf Club, Coralville, IA
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full px-8 h-12 bg-[#FFCD00] hover:bg-white text-black font-semibold transition-colors whitespace-nowrap"
                >
                  <Link to="/events">View Event &amp; Sponsorship Details</Link>
                </Button>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-stone-300 hover:text-[#FFCD00] px-3 py-2 transition-colors whitespace-nowrap"
                >
                  <FacebookIcon className="w-4 h-4" />
                  Follow for Future Event Updates
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Link
                to="/events"
                className="block rounded-2xl overflow-hidden border border-white/15 bg-stone-900 group"
              >
                <img
                  src={GOLF_OUTING_EVENT_FLYER}
                  alt="The Gregg Bentler Memorial Golf Outing flyer — October 2, 2026 at Brown Deer Golf Club"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ways to Connect & Get Involved */}
      <section className="py-20 lg:py-24 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <p className="text-xs font-semibold text-stone-500 tracking-wide mb-3">
                Get Connected
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif text-black">
                Grow the Network With Us
              </h2>
            </div>
            <Link
              to="/get-involved"
              className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:underline underline-offset-4 whitespace-nowrap"
            >
              All ways to get involved
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-stone-200 flex flex-col">
              <h3 className="text-2xl font-serif text-black mb-3">
                Join Us at Our Events
              </h3>
              <p className="text-stone-600 leading-relaxed mb-8 flex-grow">
                Show up, meet others who care about mental health well-being, and build lasting connections at our community gatherings and golf outings.
              </p>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:underline underline-offset-4"
              >
                Explore Events <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-stone-200 flex flex-col">
              <h3 className="text-2xl font-serif text-black mb-3">
                Connect on Facebook
              </h3>
              <p className="text-stone-600 leading-relaxed mb-8 flex-grow">
                Follow our official nonprofit page to network with community members, hear event announcements, and share encouragement.
              </p>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:underline underline-offset-4"
              >
                Visit Facebook Page <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-stone-200 flex flex-col">
              <h3 className="text-2xl font-serif text-black mb-3">
                Fund Student Scholarships
              </h3>
              <p className="text-stone-600 leading-relaxed mb-8 flex-grow">
                Contribute directly via Venmo to support community mental health initiatives and scholarships for the next generation of healers.
              </p>
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:underline underline-offset-4"
              >
                Donate via Venmo <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
