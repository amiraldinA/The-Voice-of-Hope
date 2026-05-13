import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Heart } from 'lucide-react';

export default function Donate() {
  return (
    <div className="flex flex-col w-full min-h-[80vh] py-20 bg-stone-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-stone-100"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-8 text-primary">
            <Heart className="w-8 h-8 fill-primary" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Support The Voice of Hope</h1>
          
          <p className="text-xl text-stone-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            Your generous contribution helps us keep our spaces open, our resources accessible, and our community growing. Together, we can make sure no one faces their struggles alone.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 max-w-2xl mx-auto">
            {['$25', '$50', '$100'].map((amount) => (
              <button 
                key={amount}
                className="py-4 text-2xl font-serif border-2 border-stone-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors text-stone-900"
              >
                {amount}
              </button>
            ))}
          </div>

          <form className="max-w-md mx-auto flex flex-col gap-4">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 font-medium">$</span>
              <input 
                type="number" 
                placeholder="Other Amount" 
                className="w-full pl-10 pr-4 py-4 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
              />
            </div>
            <Button size="lg" className="w-full text-lg py-6 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 mt-4">
              Donate Now
            </Button>
          </form>

          <p className="mt-8 text-sm text-stone-500">
            The Voice of Hope is a non-profit organization. All donations are tax-deductible to the extent allowed by law.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
