import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Quote, Send } from 'lucide-react';
import React, { useState } from 'react';

const initialStories = [
  {
    id: 1,
    author: "Anonymous Student",
    content: "I was really struggling with the transition to college. Everything felt overwhelming, and I didn't know who to talk to. Attending a Voice of Hope space gave me a place to just breathe and realize I wasn't the only one feeling this way. It changed everything for me.",
    date: "March 2024"
  },
  {
    id: 2,
    author: "Sarah M., Professional",
    content: "The online spaces have been a lifeline. With my work schedule, I couldn't make it to in-person groups, but being able to log in and connect with others who understand the pressure has been incredibly validating.",
    date: "February 2024"
  },
  {
    id: 3,
    author: "Anonymous",
    content: "Hearing the speaker at our high school assembly made me realize that asking for help isn't a weakness. It gave me the courage to finally talk to my parents about what I've been going through.",
    date: "January 2024"
  }
];

export default function Stories() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowForm(false);
      alert("Thank you for sharing your story. It will be reviewed by our team before being published.");
    }, 1000);
  };

  return (
    <div className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-20"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Stories of Hope</h1>
        <p className="text-xl text-stone-600 font-light leading-relaxed">
          Real experiences from people who have found connection and support. You are not alone in your journey.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 mb-24">
        {initialStories.map((story, i) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm relative"
          >
            <Quote className="w-10 h-10 text-primary/10 absolute top-6 left-6" />
            <div className="relative z-10 pt-4">
              <p className="text-stone-700 leading-relaxed mb-6 italic">"{story.content}"</p>
              <div className="flex justify-between items-center text-sm">
                <span className="font-medium text-stone-900">{story.author}</span>
                <span className="text-stone-500">{story.date}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto bg-stone-50 p-8 md:p-12 rounded-3xl border border-stone-200"
      >
        {!showForm ? (
          <div className="text-center">
            <h2 className="text-2xl font-serif text-stone-900 mb-4">Share Your Story</h2>
            <p className="text-stone-600 mb-8">
              Your experience could be the exact thing someone else needs to hear today. Share your journey of finding support and hope.
            </p>
            <Button onClick={() => setShowForm(true)} className="rounded-full bg-primary hover:bg-primary/90 text-white px-8">
              Submit a Story
            </Button>
          </div>
        ) : (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-serif text-stone-900 mb-2">Submit Your Story</h2>
              <p className="text-stone-600 text-sm">All stories are reviewed before publishing. You can choose to remain anonymous.</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-stone-900">Name (or "Anonymous")</label>
                <Input id="name" placeholder="How you'd like to be credited" required className="bg-white" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-stone-900">Email (kept private)</label>
                <Input id="email" type="email" placeholder="For internal contact only" required className="bg-white" />
              </div>
              <div className="space-y-2">
                <label htmlFor="story" className="text-sm font-medium text-stone-900">Your Story</label>
                <Textarea id="story" placeholder="Share your experience..." required className="min-h-[150px] bg-white" />
              </div>
              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="w-full rounded-full">
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-primary hover:bg-primary/90 text-white">
                  {isSubmitting ? 'Submitting...' : <span className="flex items-center gap-2">Submit <Send className="w-4 h-4" /></span>}
                </Button>
              </div>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
}
