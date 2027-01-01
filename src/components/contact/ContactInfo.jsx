import { MapPin, Phone, Mail, Copy, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";

const EMAIL = "shushaykebedew12@gmail.com";

export default function ContactInfo({ cardVariants }) {
  const [copied, copy] = useCopyToClipboard();
  return (
    <motion.div
      custom={0}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className="h-full"
    >
      <div className="glass-card p-5 sm:p-6 rounded-3xl 2xl:rounded-4xl h-full flex flex-col justify-between border border-slate-200 dark:border-cyan-500/20">
        {/* Contact Details */}
        <div>
          <h3 className="text-lg sm:text-xl 2xl:text-2xl font-black mb-5 sm:mb-6 text-slate-900 dark:text-white">
            Contact Details
          </h3>

          <div className="space-y-5">
            {/* Location */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30">
                <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider font-extrabold text-slate-500 dark:text-slate-400 mb-1">
                  Location
                </p>
                <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                  Addis Ababa, Ethiopia
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                <Phone className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider font-extrabold text-slate-500 dark:text-slate-400 mb-1">
                  Phone
                </p>
                <a
                  href="tel:+251943668796"
                  className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors focus:outline-none"
                  aria-label="Call +251 943 668 796"
                >
                  +251 943 668 796
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                <Mail className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider font-extrabold text-slate-500 dark:text-slate-400 mb-1">
                  Email
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors break-all focus:outline-none"
                    aria-label={`Send email to ${EMAIL}`}
                  >
                    {EMAIL}
                  </a>
                  <button
                    onClick={() => copy(EMAIL)}
                    aria-label={copied ? "Copied!" : "Copy email address"}
                    className="flex-shrink-0 cursor-pointer p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-cyan-50 dark:hover:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-all duration-200 border border-slate-200 dark:border-cyan-500/20"
                  >
                    {copied
                      ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      : <Copy className="w-4 h-4" aria-hidden="true" />
                    }
                  </button>
                </div>
                {copied && (
                  <AnimatePresence>
                    <motion.p
                      key="copied-toast"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-1"
                    >
                      Copied to clipboard!
                    </motion.p>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="relative mt-5 aspect-[16/9] min-h-[160px] w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner">
          <iframe
            title="Map of Addis Ababa, Ethiopia"
            src="https://maps.google.com/maps?q=Addis%20Ababa%2C%20Ethiopia&t=&z=12&ie=UTF8&iwloc=&output=embed"
            allowFullScreen
            loading="lazy"
            className="absolute left-0 top-0 h-full w-full border-0 opacity-85 transition-opacity hover:opacity-100"
            style={{ width: "100%", height: "100%" }}
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <a
          href="https://maps.google.com/maps?q=Addis%20Ababa%2C%20Ethiopia"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
        >
          View larger map <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  );
}
