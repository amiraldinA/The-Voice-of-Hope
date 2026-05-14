import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { Users, Star, ArrowRight, Heart } from 'lucide-react';

export default function GetInvolved() {
  return (
    <div className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-20"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Get Involved</h1>
        <p className="text-xl text-stone-600 font-light leading-relaxed">
          Part of this work happens through the people who show up for it. Help us build a culture where support is something people actually live out.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {/* Become an Ambassador */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-10 rounded-[2.5rem] border border-stone-100 shadow-xl shadow-stone-200/20 flex flex-col h-full border-t-4 border-t-primary"
        >
          <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center mb-8 shrink-0 shadow-lg">
            <Star className="w-7 h-7 text-primary" />
          </div>
          <h3 className="text-2xl font-serif text-black mb-4">Become an Ambassador</h3>
          <p className="text-stone-600 mb-8 flex-grow leading-relaxed">
            The Voice of Hope develops student ambassadors and community leaders who help facilitate our spaces and bridge generations.
          </p>
          <ul className="space-y-3 mb-10 text-stone-600 text-sm">
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>Facilitate safe, structured conversations</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>Develop leadership and active listening skills</span>
            </li>
          </ul>
          <div className="mt-auto pt-6 border-t border-stone-50">
            <Link to="/contact" className="text-black font-bold flex items-center gap-2 hover:text-primary transition-colors">
              Apply Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Join a Space */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-white p-10 rounded-[2.5rem] border border-stone-100 shadow-xl shadow-stone-200/20 flex flex-col h-full border-t-4 border-t-black"
        >
          <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-8 shrink-0 shadow-lg">
            <Users className="w-7 h-7 text-black" />
          </div>
          <h3 className="text-2xl font-serif text-black mb-4">Join a Space</h3>
          <p className="text-stone-600 mb-8 flex-grow leading-relaxed">
            The simplest way to get involved is to show up. Participate in our in-person or online spaces, and engage with the community.
          </p>
          <div className="mt-auto pt-6 border-t border-stone-50">
            <Link to="/programs" className="text-black font-bold flex items-center gap-2 hover:text-primary transition-colors">
              View Spaces <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Partner With Us */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white p-10 rounded-[2.5rem] border border-stone-100 shadow-xl shadow-stone-200/20 flex flex-col h-full border-t-4 border-t-stone-200"
        >
          <div className="w-14 h-14 bg-stone-100 rounded-2xl flex items-center justify-center mb-8 shrink-0 shadow-sm border border-stone-200">
            <Heart className="w-7 h-7 text-black" />
          </div>
          <h3 className="text-2xl font-serif text-black mb-4">Partner With Us</h3>
          <p className="text-stone-600 mb-8 flex-grow leading-relaxed">
            Are you an organization or school looking to bring The Voice of Hope to your community? Let's take the next step together.
          </p>
          <div className="mt-auto pt-6 border-t border-stone-50">
            <Link to="/contact" className="text-black font-bold flex items-center gap-2 hover:text-primary transition-colors">
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Official Merchandise Store */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-black text-white p-10 rounded-[2.5rem] shadow-2xl flex flex-col h-full relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary opacity-10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110 duration-700" />
          <div className="flex flex-col gap-4 mb-8 relative z-10">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/20">
              <Star className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-3xl font-serif text-white leading-tight">Official <br />Merchandise</h3>
          </div>
          <p className="text-stone-400 mb-8 flex-grow relative z-10 text-lg leading-relaxed">
            Support The Voice of Hope and spread awareness with our mission-driven apparel. Releases coming soon to our online store.
          </p>
          <div className="mt-auto pt-6 relative z-10">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-primary/20 rounded-full text-xs font-bold text-primary uppercase tracking-widest border border-primary/30">
              Launching Soon
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
