import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Users,
  Star,
  HeartHandshake,
  ArrowRight,
  ExternalLink,
  ShoppingBag,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  ORG_NAME,
  FACEBOOK_URL,
  VENMO_URL,
  VENMO_HANDLE,
} from '../lib/org';

export default function GetInvolved() {
  return (
    <div className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mb-16"
      >
        <p className="text-xs font-semibold text-stone-500 tracking-wide mb-3">
          Community Connection &amp; Action · {ORG_NAME}
        </p>
        <h1 className="text-4xl md:text-5xl font-serif text-black mb-5 leading-tight text-balance">
          Get Involved
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          A strong network is built by the people who show up. Whether you join us on the golf course, connect with neighbors online, or help fund a student&apos;s education, there is a meaningful place for you here.
        </p>
      </motion.div>

      {/* Balanced 2x2 Grid of Involvement Pathways */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
        {/* Join Us at Our Events (replaces Join a Space) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 sm:p-10 rounded-2xl border border-stone-200 flex flex-col h-full"
        >
          <div className="w-12 h-12 bg-[#FFCD00] rounded-xl flex items-center justify-center mb-6 shrink-0">
            <Calendar className="w-6 h-6 text-black" />
          </div>
          <h2 className="text-2xl font-serif text-black mb-3">
            Join Us at Our Events
          </h2>
          <p className="text-stone-600 mb-6 flex-grow leading-relaxed">
            The simplest and most impactful way to get involved is to show up at our community gatherings, fundraisers, and memorial golf outings. Meet others, grow your network, and help build a community where no one faces mental health challenges alone.
          </p>
          <div className="pt-5 border-t border-stone-100">
            <Link
              to="/events"
              className="text-black font-semibold text-sm inline-flex items-center gap-2 hover:underline underline-offset-4"
            >
              Explore Our Events <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Connect on Facebook */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="bg-white p-8 sm:p-10 rounded-2xl border border-stone-200 flex flex-col h-full"
        >
          <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-6 shrink-0">
            <Users className="w-6 h-6 text-[#FFCD00]" />
          </div>
          <h2 className="text-2xl font-serif text-black mb-3">
            Connect &amp; Network on Facebook
          </h2>
          <p className="text-stone-600 mb-6 flex-grow leading-relaxed">
            Stay plugged into {ORG_NAME} online. Follow our official nonprofit Facebook page to network with community members, hear first about upcoming events, and share mental health education and scholarship news.
          </p>
          <div className="pt-5 border-t border-stone-100">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black font-semibold text-sm inline-flex items-center gap-2 hover:underline underline-offset-4"
            >
              Visit Our Facebook Page <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Become an Ambassador */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-white p-8 sm:p-10 rounded-2xl border border-stone-200 flex flex-col h-full"
        >
          <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center mb-6 shrink-0 border border-stone-200">
            <Star className="w-6 h-6 text-black" />
          </div>
          <h2 className="text-2xl font-serif text-black mb-3">
            Become an Ambassador
          </h2>
          <p className="text-stone-600 mb-5 leading-relaxed">
            Help champion mental health awareness, community connection, and student scholarship outreach in your school, workplace, or neighborhood.
          </p>
          <ul className="space-y-2 mb-6 text-stone-600 text-sm flex-grow">
            <li>• Represent {ORG_NAME} at local gatherings and community events</li>
            <li>• Bridge generations through active listening and genuine connection</li>
            <li>• Help share mental health resources and scholarship opportunities</li>
          </ul>
          <div className="pt-5 border-t border-stone-100">
            <Link
              to="/contact"
              className="text-black font-semibold text-sm inline-flex items-center gap-2 hover:underline underline-offset-4"
            >
              Apply to Get Involved <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Partner & Sponsor With Us */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="bg-white p-8 sm:p-10 rounded-2xl border border-stone-200 flex flex-col h-full"
        >
          <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center mb-6 shrink-0 border border-stone-200">
            <HeartHandshake className="w-6 h-6 text-black" />
          </div>
          <h2 className="text-2xl font-serif text-black mb-3">
            Partner &amp; Sponsor With Us
          </h2>
          <p className="text-stone-600 mb-6 flex-grow leading-relaxed">
            Local businesses, schools, and community organizations play a vital role in our work—from sponsoring events like The Gregg Bentler Memorial Golf Outing to supporting scholarships for future mental health professionals.
          </p>
          <div className="pt-5 border-t border-stone-100 flex flex-wrap gap-6">
            <Link
              to="/contact"
              className="text-black font-semibold text-sm inline-flex items-center gap-2 hover:underline underline-offset-4"
            >
              Partner With Us <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/events"
              className="text-stone-600 hover:text-black font-medium text-sm inline-flex items-center gap-1.5"
            >
              View Sponsorship Tiers
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Split: Donate via Venmo & Official Merch */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-black text-white p-8 sm:p-10 rounded-2xl flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#FFCD00] tracking-wide mb-2">
              Direct Support
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif text-white mb-3">
              Support Student Scholarships via Venmo
            </h2>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
              Every contribution to {VENMO_HANDLE} directly funds mental health community initiatives and scholarships for students pursuing careers in counseling, social work, and healing professions.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              className="rounded-full bg-[#FFCD00] hover:bg-white text-black font-semibold px-7 h-11 transition-colors"
            >
              <a
                href={VENMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                Give on Venmo <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-white/25 bg-transparent text-white hover:bg-white hover:text-black px-6 h-11 font-medium"
            >
              <Link to="/donate">Donation Options</Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#FAFAF9] p-8 sm:p-10 rounded-2xl border border-stone-200 flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-xl bg-white border border-stone-200 flex items-center justify-center mb-5">
              <ShoppingBag className="w-5 h-5 text-black" />
            </div>
            <h2 className="text-2xl font-serif text-black mb-3">
              Official Merchandise
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed mb-6">
              Show your support for {ORG_NAME} and help start conversations about mental health with mission-driven apparel.
            </p>
          </div>
          <p className="text-xs font-semibold text-stone-500 pt-4 border-t border-stone-200">
            Online store launching soon · Follow Facebook for release dates
          </p>
        </div>
      </div>
    </div>
  );
}
