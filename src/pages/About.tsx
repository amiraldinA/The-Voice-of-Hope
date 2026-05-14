import { motion } from 'motion/react';

import GreggImagePath from '../imgs/Gregg.png';

export default function About() {
  return (
    <div className="py-20 md:py-32 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8">About Us</h1>
        
        <div className="prose prose-lg prose-stone max-w-none">
          <p className="text-xl text-stone-600 leading-relaxed mb-12 font-light">
            The Voice of Hope was built on a simple but powerful belief: everyone deserves a place to be heard, supported, and connected, no matter where they are in life.
          </p>

          <section className="mb-16">
            <h2 className="text-3xl font-serif text-stone-900 mb-6">Our Story & Inspiration</h2>
            <div className="bg-stone-50 p-8 rounded-3xl border border-stone-100 mb-8 flex flex-col gap-8">
              <p className="text-stone-700 leading-relaxed">
                Gregg Bentler was one of the beloved voices of the Iowa Hawkeyes. He had a way of walking into a room and making everyone in it feel like they belonged. He was known not just for what he said, but for how he made people feel: seen, valued, and supported without ever needing the spotlight. The Voice of Hope was created to carry that same spirit forward.
              </p>
              <figure className="w-full max-w-lg mx-auto rounded-2xl overflow-hidden shadow-xl border border-stone-200 group relative">
                <img 
                  src={GreggImagePath} 
                  alt="Gregg Bentler - In Loving Memory" 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if(parent) parent.style.display = 'none';
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-sm p-4 text-white text-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-sm font-serif italic">"Making everyone feel like they belonged."</p>
                </div>
              </figure>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-serif text-stone-900 mb-6">Our Mission</h2>
            <p className="text-stone-700 leading-relaxed mb-6">
              The Voice of Hope creates safe, structured spaces, both in-person and online, where people at every stage of life can speak openly, feel truly heard, and be connected to the support, resources, and community they need so that no one has to face their struggles alone.
            </p>
            <p className="text-stone-700 leading-relaxed">
              That means building real spaces where students, adults, and professionals can have honest conversations rooted in listening, shared experience, and genuine support. These are not surface-level interactions. They are environments where people can speak openly, feel understood, and learn about the resources available to them.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-serif text-stone-900 mb-6">Our Impact</h2>
            <p className="text-stone-700 leading-relaxed mb-6">
              Support only matters if people can actually reach it. The Voice of Hope works to increase awareness and accessibility of available resources so that taking the next step toward help feels possible for anyone, not just those who already know where to look or have access to help.
            </p>
            <p className="text-stone-700 leading-relaxed">
              We also bring in speakers who share their own experiences and expertise, adding real voices to the conversation and showing people they are not alone in what they are going through.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-serif text-stone-900 mb-6">Our People</h2>
            <p className="text-stone-700 leading-relaxed mb-8">
              Part of that work happens through the people who show up for it. The Voice of Hope develops student ambassadors and community leaders who help facilitate these spaces, bridge generations, and build a culture where support and mental health awareness are something people actually live out, not just talk about.
            </p>
            
            <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10 text-center">
              <p className="text-2xl font-serif text-stone-900 italic">
                No one should have to face their struggles alone. That is why The Voice of Hope exists.
              </p>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
