import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Reach out—you're not alone.</h1>
          <p className="text-xl text-stone-600 font-light leading-relaxed mb-12">
            Whether you're looking for support, want to become an ambassador, or want to bring a speaker to your school, we're here to listen.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900 text-lg">Email Us</h3>
                <p className="text-stone-600 mt-1">hello@thevoiceofhope.org</p>
                <p className="text-stone-500 text-sm mt-1">We aim to respond within 48 hours.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900 text-lg">Location</h3>
                <p className="text-stone-600 mt-1">Iowa City, IA</p>
                <p className="text-stone-500 text-sm mt-1">Serving the local community and beyond via online spaces.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white p-8 md:p-10 rounded-3xl border border-stone-200 shadow-sm"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-stone-900">Name</label>
              <Input id="name" placeholder="Your name" className="rounded-xl border-stone-200 focus-visible:ring-primary" />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-stone-900">Email</label>
              <Input id="email" type="email" placeholder="your@email.com" className="rounded-xl border-stone-200 focus-visible:ring-primary" />
            </div>

            <div className="space-y-2">
              <label htmlFor="interest" className="text-sm font-medium text-stone-900">I'm interested in...</label>
              <select 
                id="interest" 
                className="flex h-10 w-full items-center justify-between rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="" disabled selected>Select an option</option>
                <option value="support">Finding Support / Joining a Space</option>
                <option value="ambassador">Becoming an Ambassador</option>
                <option value="speaker">Requesting a Speaker</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-stone-900">Message</label>
              <Textarea 
                id="message" 
                placeholder="How can we help?" 
                className="min-h-[120px] rounded-xl border-stone-200 focus-visible:ring-primary" 
              />
            </div>
            
            <Button type="submit" className="w-full rounded-full bg-primary hover:bg-primary/90 text-white py-6 text-lg">
              Send Message
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
