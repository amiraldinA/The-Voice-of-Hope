import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { Mic, Users, GraduationCap } from 'lucide-react';

export default function Speakers() {
  return (
    <div className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-20"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Our Speakers</h1>
        <p className="text-xl text-stone-600 font-light leading-relaxed">
          Adding real voices to the conversation and showing people they are not alone in what they are going through.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-serif text-stone-900 mb-6">Why It Matters</h2>
          <p className="text-stone-600 leading-relaxed mb-6 text-lg">
            Hearing someone else share their story can be the catalyst for someone else to seek help. Our speakers bring lived experiences, professional expertise, and genuine vulnerability to every engagement.
          </p>
          <p className="text-stone-600 leading-relaxed text-lg">
            By sharing openly, they help break down stigma and build a culture where mental health awareness is something people actually live out, not just talk about.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-stone-100 rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-2xl font-serif text-stone-900 mb-8">Example Topics</h3>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-stone-900">Navigating Transitions</h4>
                <p className="text-stone-600 text-sm mt-1">From high school to college, or college to career.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 mt-1">
                <Mic className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h4 className="font-semibold text-stone-900">The Power of Vulnerability</h4>
                <p className="text-stone-600 text-sm mt-1">How opening up can build stronger communities.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-1">
                <GraduationCap className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-stone-900">Student Athlete Mental Health</h4>
                <p className="text-stone-600 text-sm mt-1">Balancing performance pressures with well-being.</p>
              </div>
            </li>
          </ul>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-primary text-white rounded-3xl p-10 md:p-16 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-serif mb-6">Bring a Speaker to Your School, Organization, or Community</h2>
        <p className="text-primary-light max-w-2xl mx-auto mb-10 text-lg">
          Interested in having someone from The Voice of Hope speak at your school, organization, or community event? We'd love to connect.
        </p>
        <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-stone-100 px-8">
          <Link to="/contact">Request a Speaker</Link>
        </Button>
      </motion.div>
    </div>
  );
}
