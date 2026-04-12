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

      <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-stone-900 text-white p-10 md:p-16 rounded-3xl"
        >
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
            <Star className="w-8 h-8 text-primary-light" />
          </div>
          <h2 className="text-3xl font-serif mb-6">Become an Ambassador</h2>
          <p className="text-stone-300 leading-relaxed mb-8 text-lg">
            The Voice of Hope develops student ambassadors and community leaders who help facilitate our spaces and bridge generations.
          </p>
          <ul className="space-y-4 mb-10">
            <li className="flex items-center gap-3 text-stone-300">
              <div className="w-2 h-2 rounded-full bg-primary-light" />
              Facilitate safe, structured conversations
            </li>
            <li className="flex items-center gap-3 text-stone-300">
              <div className="w-2 h-2 rounded-full bg-primary-light" />
              Develop leadership and active listening skills
            </li>
            <li className="flex items-center gap-3 text-stone-300">
              <div className="w-2 h-2 rounded-full bg-primary-light" />
              Connect peers to vital resources
            </li>
          </ul>
          <Button asChild size="lg" className="rounded-full bg-white text-stone-900 hover:bg-stone-100 w-full sm:w-auto">
            <Link to="/contact">Apply to be an Ambassador</Link>
          </Button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-2xl font-serif text-stone-900">Join a Space</h3>
            </div>
            <p className="text-stone-600 mb-6">
              The simplest way to get involved is to show up. Participate in our in-person or online spaces.
            </p>
            <Link to="/programs" className="text-primary font-medium flex items-center gap-2 hover:underline">
              View upcoming spaces <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-serif text-stone-900">Partner With Us</h3>
            </div>
            <p className="text-stone-600 mb-6">
              Are you an organization or school looking to bring The Voice of Hope to your community? Let's talk.
            </p>
            <Link to="/contact" className="text-primary font-medium flex items-center gap-2 hover:underline">
              Reach out to partner <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
