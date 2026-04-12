import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { MapPin, Monitor, HeartHandshake, ShieldCheck, Lock } from 'lucide-react';

export default function Programs() {
  return (
    <div className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-20"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Programs & Spaces</h1>
        <p className="text-xl text-stone-600 font-light leading-relaxed">
          We create environments where you can speak openly, feel understood, and connect with others.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white p-10 rounded-3xl border border-stone-100 shadow-sm"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary">
            <MapPin className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-serif text-stone-900 mb-4">In-Person Spaces</h2>
          <p className="text-stone-600 leading-relaxed mb-8">
            Join us in Iowa City and surrounding areas for structured, face-to-face gatherings. These spaces are designed to foster genuine connection and shared experience in a comfortable, welcoming physical environment.
          </p>
          <Button asChild className="rounded-full bg-primary hover:bg-primary/90">
            <Link to="/contact">Find a Local Space</Link>
          </Button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white p-10 rounded-3xl border border-stone-100 shadow-sm"
        >
          <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-8 text-secondary">
            <Monitor className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-serif text-stone-900 mb-4">Online Spaces</h2>
          <p className="text-stone-600 leading-relaxed mb-8">
            Accessible from anywhere, our virtual spaces offer the same level of support and connection. Perfect for those who prefer the comfort of their own home or have busy schedules.
          </p>
          <Button asChild className="rounded-full bg-secondary hover:bg-secondary/90 text-white">
            <Link to="/contact">Join a Virtual Space</Link>
          </Button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-stone-900 text-white rounded-3xl p-10 md:p-16"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif mb-4">What to Expect</h2>
          <p className="text-stone-400 max-w-2xl mx-auto">
            Walking into a new space can be intimidating. Here is our promise to you when you join a Voice of Hope conversation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <HeartHandshake className="w-8 h-8 text-primary-light" />
            </div>
            <h3 className="text-xl font-semibold mb-3">No Judgment</h3>
            <p className="text-stone-400 text-sm leading-relaxed">
              Come exactly as you are. Our spaces are built on radical acceptance and empathy.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock className="w-8 h-8 text-primary-light" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Confidential</h3>
            <p className="text-stone-400 text-sm leading-relaxed">
              What is shared in the space stays in the space. Trust is the foundation of our community.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-8 h-8 text-primary-light" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Guided Conversations</h3>
            <p className="text-stone-400 text-sm leading-relaxed">
              Trained facilitators ensure the conversation remains safe, productive, and supportive for everyone.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
