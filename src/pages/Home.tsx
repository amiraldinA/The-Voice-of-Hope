import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { MessageCircleHeart, Users, BookOpen, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-40 lg:pb-56 overflow-hidden bg-white">
        {/* Hawkeye background accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[500px] bg-primary/5 rounded-[100%] blur-3xl -z-10" />
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8 inline-block"
          >
            <span className="px-4 py-1.5 rounded-full bg-black text-white text-[10px] uppercase tracking-widest font-bold">
              The Voice of Hope
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-serif text-black tracking-tight max-w-5xl mx-auto leading-[1.05] drop-shadow-sm"
          >
            You Don't Have To Go Through This <span className="text-primary italic">Alone.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mt-10 text-xl md:text-2xl text-stone-700 max-w-3xl mx-auto font-light leading-relaxed"
          >
            We create safe, structured spaces where you can be heard, supported, and connected to the help you need.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="mt-14 flex flex-col sm:flex-row gap-5 justify-center items-center"
          >
            <Button asChild size="lg" className="rounded-full px-10 py-7 text-lg bg-black hover:bg-primary text-white hover:text-black w-full sm:w-auto shadow-xl transition-all duration-300">
              <Link to="/contact">Find Support</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-10 py-7 text-lg border-stone-200 text-black hover:bg-stone-50 w-full sm:w-auto mt-2 sm:mt-0 transition-all">
              <Link to="/about">Learn More</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-10 py-7 text-lg border-black text-black hover:bg-primary hover:border-primary hover:text-black w-full sm:w-auto mt-2 sm:mt-0 transition-all font-semibold">
              <Link to="/donate">Donate Now</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-stone-900">What We Do</h2>
            <div className="w-24 h-1 bg-secondary/50 mx-auto mt-6 rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-stone-50 transition-colors"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
                <MessageCircleHeart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900 mb-4">Safe Conversations</h3>
              <p className="text-stone-600 leading-relaxed">
                Structured spaces, both in-person and online, where you can speak openly without judgment and feel truly understood.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-stone-50 transition-colors"
            >
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 text-secondary">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900 mb-4">Real Community</h3>
              <p className="text-stone-600 leading-relaxed">
                Connect with others who share similar experiences. Build relationships rooted in listening and genuine support.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-stone-50 transition-colors"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900 mb-4">Access to Resources</h3>
              <p className="text-stone-600 leading-relaxed">
                Support only matters if people can actually reach it. We connect you to the tools and professional help you need.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why It Matters / Quote */}
      <section className="py-24 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-8 text-stone-100">Why It Matters</h2>
            <blockquote className="text-2xl md:text-3xl font-serif italic font-light leading-relaxed text-stone-300">
              "No one should have to face their struggles alone. That is why The Voice of Hope exists."
            </blockquote>
            <p className="mt-8 text-lg text-stone-400 max-w-2xl mx-auto">
              We believe everyone deserves a place to be heard, supported, and connected, no matter where they are in life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How to Get Involved */}
      <section className="py-24 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-4">Get Involved</h2>
              <p className="text-lg text-stone-600 max-w-2xl">
                There are many ways to be part of our community. Whether you need support or want to offer it, there's a place for you here.
              </p>
            </div>
            <Button asChild variant="ghost" className="text-primary hover:text-primary/80 hover:bg-primary/5">
              <Link to="/get-involved" className="flex items-center gap-2">
                View all opportunities <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Attend a Space",
                desc: "Join one of our in-person or online structured conversations.",
                link: "/programs",
                action: "Find a Space"
              },
              {
                title: "Become an Ambassador",
                desc: "Help facilitate spaces and build a culture of support in your community.",
                link: "/get-involved",
                action: "Apply Now"
              },
              {
                title: "Bring Us to You",
                desc: "Host a speaker or start a conversation space at your school or organization.",
                link: "/speakers",
                action: "Learn More"
              }
            ].map((item, i) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
              >
                <h3 className="text-2xl font-serif text-stone-900 mb-4">{item.title}</h3>
                <p className="text-stone-600 mb-8 flex-grow">{item.desc}</p>
                <Button asChild variant="outline" className="w-full rounded-full border-stone-200 hover:bg-stone-50">
                  <Link to={item.link}>{item.action}</Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
