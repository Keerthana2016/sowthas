import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export default function AdmissionCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#8B6508] via-[#B8860B] to-[#D4AF37] py-20 sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-black/10" />
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-white/25 bg-white/20 px-6 py-2 text-white backdrop-blur-md">
            ✨ Admissions Open • 2026
          </span>

          <h2 className="heading-font mt-7 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Turn Your Passion Into a Fashion Career
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/90 sm:text-lg lg:text-xl">
            Join <strong>SOWTHAS Fashion Academy</strong> and transform your creativity into a
            successful profession. Learn through practical workshops, expert mentorship,
            portfolio development, certification, and dedicated placement assistance.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row sm:gap-6">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-[#B8860B] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:scale-105"
            >
              Apply Now
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#B8860B]"
            >
              <Phone size={18} />
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
