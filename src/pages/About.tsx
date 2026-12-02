import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  ORG_NAME,
  MISSION_PARAGRAPH_1,
  MISSION_PARAGRAPH_2,
  GREGG_TRIBUTE,
  FACEBOOK_URL,
} from '../lib/org';
import GreggImagePath from '../imgs/Gregg.png';

export default function About() {
  return (
    <div className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-xs font-semibold text-stone-500 tracking-wide mb-3">
          Who We Are &amp; Why We Gather
        </p>
        <h1 className="text-4xl md:text-5xl font-serif text-black mb-10 leading-tight text-balance">
          About {ORG_NAME}
        </h1>

        {/* Mission Statement */}
        <section className="mb-16 pb-14 border-b border-stone-200">
          <h2 className="text-2xl md:text-3xl font-serif text-black mb-6">
            Our Mission
          </h2>
          <div className="space-y-5 text-lg text-stone-700 leading-relaxed max-w-3xl">
            <p>{MISSION_PARAGRAPH_1}</p>
            <p>{MISSION_PARAGRAPH_2}</p>
          </div>
        </section>

        {/* Story & Tribute to Gregg Bentler */}
        <section className="mb-16 pb-14 border-b border-stone-200">
          <h2 className="text-2xl md:text-3xl font-serif text-black mb-6">
            In Loving Memory of Gregg Bentler
          </h2>
          <div className="bg-[#FAFAF9] p-6 sm:p-10 rounded-2xl border border-stone-200 flex flex-col gap-8">
            <p className="text-stone-700 text-lg leading-relaxed">
              {GREGG_TRIBUTE}
            </p>
            <p className="text-stone-600 leading-relaxed">
              Gregg had an extraordinary gift for walking into any room and bringing people together. He was remembered not only for his unmistakable voice, but for the warmth and genuine connection he extended to everyone around him. {ORG_NAME} carries that spirit forward by fostering authentic community connections and opening doors for the next generation.
            </p>
            <figure className="w-full max-w-lg mx-auto">
              <div className="rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
                <img
                  src={GreggImagePath}
                  alt="Gregg Bentler — In Loving Memory"
                  className="w-full h-auto object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) parent.style.display = 'none';
                  }}
                />
              </div>
              <figcaption className="text-xs font-serif italic text-stone-500 mt-3 text-center">
                Gregg Bentler — Cherished friend, family, and beloved voice of the Iowa Hawkeyes.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Networking & Community Connection */}
        <section className="mb-16 pb-14 border-b border-stone-200">
          <h2 className="text-2xl md:text-3xl font-serif text-black mb-6">
            Power of Networking &amp; Connection
          </h2>
          <div className="space-y-5 text-stone-700 leading-relaxed max-w-3xl">
            <p>
              Mental health and well-being thrive in community. We focus on creating genuine opportunities for networking and human connection—bringing together individuals, families, students, community partners, and mental health advocates across Iowa City and beyond.
            </p>
            <p>
              Through community events like The Gregg Bentler Memorial Golf Outing, local partnerships, and our growing online network, we strengthen the relationships that help people feel supported and ensure vital mental health education and resources are within reach.
            </p>
          </div>
        </section>

        {/* Investing in the Next Generation */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-serif text-black mb-6">
            Investing in the Next Generation
          </h2>
          <div className="space-y-5 text-stone-700 leading-relaxed max-w-3xl mb-10">
            <p>
              Our commitment extends beyond today through scholarships dedicated to students impacted by mental health challenges and those pursuing careers in mental health, counseling, social work, and other healing professions.
            </p>
            <p>
              Every donation, event sponsorship, and community partnership directly expands our ability to support students who are stepping up to serve and heal their communities.
            </p>
          </div>

          <div className="bg-black text-white p-8 sm:p-10 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-serif text-white mb-2">
                Be Part of the Network
              </h3>
              <p className="text-stone-300 text-sm max-w-md">
                Follow our community on Facebook, attend an upcoming gathering, or support student scholarships directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button
                asChild
                className="rounded-full bg-[#FFCD00] hover:bg-white text-black font-semibold px-6"
              >
                <Link to="/donate" className="inline-flex items-center gap-2">
                  Donate <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2 text-sm font-medium text-white hover:border-[#FFCD00] hover:text-[#FFCD00] transition-colors"
              >
                Facebook <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
