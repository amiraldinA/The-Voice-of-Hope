import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import {
  Mail,
  MapPin,
  Phone,
  ExternalLink,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { ORG_NAME, FACEBOOK_URL } from '../lib/org';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setInterest('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column — Info & Connections */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <p className="text-xs font-semibold text-stone-500 tracking-wide mb-3">
            Connect With {ORG_NAME}
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-black mb-5 leading-tight text-balance">
            Reach Out — You&apos;re Not Alone.
          </h1>
          <p className="text-lg text-stone-600 leading-relaxed mb-10">
            Whether you want to connect with our community network, ask about upcoming events or sponsorships, learn about student scholarships, or get involved, we&apos;d love to hear from you.
          </p>

          <div className="space-y-6 border-t border-stone-200 pt-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-black text-[#FFCD00] rounded-xl flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-sans font-semibold text-black text-base">
                  Facebook Community
                </h2>
                <p className="text-stone-600 text-sm mt-0.5">
                  Follow updates, connect with neighbors, and hear about upcoming events.
                </p>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-black hover:underline underline-offset-4 mt-1.5"
                >
                  Visit {ORG_NAME} on Facebook
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#FFCD00] text-black rounded-xl flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-sans font-semibold text-black text-base">
                  Sponsorships &amp; Partnerships
                </h2>
                <p className="text-stone-600 text-sm mt-0.5">Joyce Rossie</p>
                <div className="flex flex-col gap-1 mt-1 text-sm">
                  <a
                    href="mailto:jrossie614@gmail.com"
                    className="text-black hover:underline underline-offset-4"
                  >
                    jrossie614@gmail.com
                  </a>
                  <a
                    href="tel:3193304841"
                    className="text-stone-700 hover:text-black tabular-nums"
                  >
                    319-330-4841
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-stone-100 border border-stone-200 text-black rounded-xl flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-sans font-semibold text-black text-base">
                  Event Questions
                </h2>
                <p className="text-stone-600 text-sm mt-0.5">Ray Galindo</p>
                <a
                  href="tel:3193302435"
                  className="text-sm text-black hover:underline underline-offset-4 tabular-nums mt-1 inline-block"
                >
                  319-330-2435
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-stone-100 border border-stone-200 text-black rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-sans font-semibold text-black text-base">
                  Location &amp; Mail
                </h2>
                <p className="text-stone-600 text-sm mt-0.5">
                  Iowa City, IA · J Rossie, 614 Grant St., Iowa City, IA 52240
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Working Inquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7 bg-[#FAFAF9] p-8 sm:p-10 rounded-2xl border border-stone-200"
        >
          {submitted ? (
            <div className="py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-black text-[#FFCD00] flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-serif text-black mb-3">
                Thank You for Reaching Out
              </h2>
              <p className="text-stone-600 max-w-md mx-auto mb-8 leading-relaxed text-sm sm:text-base">
                We received your message{name ? `, ${name}` : ''}. A member of {ORG_NAME} will follow up at{' '}
                <span className="font-medium text-black">{email}</span>. For immediate event or sponsorship questions, feel free to reach out to Joyce Rossie or Ray Galindo directly.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                className="rounded-full border-stone-300 text-black hover:bg-white px-7"
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <h2 className="text-2xl font-serif text-black mb-1">
                  Send Us a Message
                </h2>
                <p className="text-sm text-stone-600">
                  We aim to respond within 48 hours.
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-black block"
                >
                  Name
                </label>
                <Input
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-xl border-stone-200 bg-white focus-visible:ring-black"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-black block"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="rounded-xl border-stone-200 bg-white focus-visible:ring-black"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="interest"
                  className="text-sm font-medium text-black block"
                >
                  How would you like to connect?
                </label>
                <select
                  id="interest"
                  required
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="flex h-10 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  <option value="networking">
                    Community Networking &amp; Connection
                  </option>
                  <option value="events">Events &amp; Sponsorships</option>
                  <option value="scholarships">
                    Scholarships &amp; Education
                  </option>
                  <option value="ambassador">
                    Becoming an Ambassador / Volunteering
                  </option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-black block"
                >
                  Message
                </label>
                <Textarea
                  id="message"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can connect or help..."
                  className="min-h-[130px] rounded-xl border-stone-200 bg-white focus-visible:ring-black"
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-full bg-black hover:bg-[#FFCD00] text-white hover:text-black h-12 text-base font-semibold transition-colors"
              >
                Send Message
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
