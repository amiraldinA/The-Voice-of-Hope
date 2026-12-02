import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Heart,
  ExternalLink,
  Copy,
  Check,
  Mail,
  GraduationCap,
  Users,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  ORG_NAME,
  ORG_EIN,
  VENMO_URL,
  VENMO_HANDLE,
} from '../lib/org';

const PRESET_AMOUNTS = [25, 50, 100, 250];

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(50);
  const [customAmount, setCustomAmount] = useState('');
  const [copied, setCopied] = useState(false);

  const activeAmount =
    selectedAmount === 'custom'
      ? Number(customAmount) > 0
        ? Number(customAmount)
        : null
      : selectedAmount;

  const handleCopyVenmo = async () => {
    try {
      await navigator.clipboard.writeText(VENMO_HANDLE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="w-full py-16 md:py-24 bg-[#FAFAF9]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <p className="text-xs font-semibold text-stone-500 tracking-wide mb-3">
            Give to the Network
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-black mb-6 leading-tight text-balance">
            Support {ORG_NAME}
          </h1>
          <p className="text-lg text-stone-700 leading-relaxed">
            Every gift fuels meaningful community connections, mental health education, and scholarships for students stepping into counseling, social work, and healing careers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Giving Card — Venmo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl border border-stone-200"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-[#FFCD00] text-black flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-serif text-black leading-tight">
                  Give via Venmo
                </h2>
                <p className="text-sm text-stone-500">
                  Our primary payment method for fast, direct donations
                </p>
              </div>
            </div>

            {/* Suggested Amounts */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-stone-500 mb-3">
                Choose a suggested gift amount (entered in Venmo)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
                {PRESET_AMOUNTS.map((amount) => {
                  const isSelected = selectedAmount === amount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setSelectedAmount(amount)}
                      className={`py-3 px-4 rounded-xl text-lg font-serif tabular-nums border transition-colors ${
                        isSelected
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-stone-200 hover:border-black'
                      }`}
                    >
                      ${amount}
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 font-medium">
                  $
                </span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={customAmount}
                  onFocus={() => setSelectedAmount('custom')}
                  onChange={(e) => {
                    setSelectedAmount('custom');
                    setCustomAmount(e.target.value);
                  }}
                  placeholder="Enter a custom amount"
                  aria-label="Custom donation amount in dollars"
                  className="w-full pl-9 pr-4 py-3 rounded-xl border border-stone-200 bg-white text-black focus:outline-none focus:ring-2 focus:ring-black text-base tabular-nums"
                />
              </div>
            </div>

            {/* Venmo Account Box */}
            <div className="bg-[#FAFAF9] border border-stone-200 rounded-xl p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-stone-500">
                  Official Venmo Account
                </p>
                <p className="text-lg font-semibold text-black mt-0.5">
                  {VENMO_HANDLE}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyVenmo}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-stone-300 bg-white text-xs font-semibold text-black hover:bg-stone-50 transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    Copied Handle
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Handle
                  </>
                )}
              </button>
            </div>

            {/* Primary Venmo CTA */}
            <Button
              asChild
              size="lg"
              className="w-full h-14 rounded-full bg-black hover:bg-[#FFCD00] text-white hover:text-black text-base font-semibold transition-colors"
            >
              <a
                href={VENMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2"
              >
                <span>
                  {activeAmount
                    ? `Donate $${activeAmount.toLocaleString()} on Venmo`
                    : 'Donate on Venmo'}
                </span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>

            <p className="mt-4 text-xs text-stone-500 text-center">
              Opens{' '}
              <a
                href={VENMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-black break-all"
              >
                venmo.com/u/TheVoiceOfHopeNetwork
              </a>{' '}
              in a new tab.
            </p>
          </motion.div>

          {/* Right Column — Mission Impact & Check Option */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-white p-8 rounded-2xl border border-stone-200">
              <h2 className="text-xl font-serif text-black mb-4">
                Where Your Gift Goes
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed mb-6">
                Your generosity goes straight back into our community—creating welcoming gatherings, expanding access to mental health resources, and lifting up the next generation of caregivers.
              </p>
              <div className="space-y-4 pt-4 border-t border-stone-100">
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-black shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-black font-sans">
                      Student Scholarships
                    </h3>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Supporting students impacted by mental health challenges or pursuing counseling, social work, and healing careers.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-black shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-black font-sans">
                      Community Connection &amp; Education
                    </h3>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Funding local gatherings, networking initiatives, and mental health service outreach for those in need.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-stone-200">
              <div className="flex items-center gap-2.5 mb-3">
                <Mail className="w-4 h-4 text-black" />
                <h2 className="text-lg font-serif text-black">
                  Prefer to Give by Check?
                </h2>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed mb-4">
                Checks can be made payable to <strong>{ORG_NAME}</strong> and mailed to:
              </p>
              <address className="not-italic text-sm text-black bg-[#FAFAF9] border border-stone-200 rounded-xl p-4 leading-relaxed">
                J Rossie
                <br />
                614 Grant St.
                <br />
                Iowa City, IA 52240
              </address>
              <p className="mt-5 text-xs text-stone-500 leading-relaxed">
                {ORG_NAME} is a 501(c)(3) tax-exempt nonprofit organization (EIN:{' '}
                <span className="tabular-nums font-medium text-stone-700">
                  {ORG_EIN}
                </span>
                ). Donations are tax-deductible to the extent allowed by law.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
