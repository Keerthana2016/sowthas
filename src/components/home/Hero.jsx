import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "../../assets/sowthas/hero-graduation.jpg";
import logo from "../../assets/sowthas/logo.jpg";

const stats = [
  { value: "1000+", label: "Students Trained" },
  { value: "10+", label: "Years Excellence" },
  { value: "95%", label: "Practical Training" },
];

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#FFFDF9] pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="absolute -left-52 top-40 h-[380px] w-[500px] rounded-full bg-[#B57A2B]/5" />
      <div className="absolute -right-44 -top-20 h-[380px] w-[500px] rounded-full bg-[#B57A2B]/10" />

      <div className="absolute left-0 top-0 h-64 w-64 opacity-15">
        <svg viewBox="0 0 300 300" className="h-full w-full">
          <path d="M0,150 C60,60 120,60 180,150 S300,240 300,150" fill="none" stroke="#B57A2B" strokeWidth="2" />
          <path d="M40,40 C120,100 180,20 260,120" fill="none" stroke="#B57A2B" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <div className="mx-auto mb-6 flex w-fit items-center gap-3 rounded-full border border-[#E8D7B5] bg-white/80 px-4 py-2 shadow-sm lg:mx-0">
            <img src={logo} alt="SOWTHAS Fashion Academy logo" className="h-9 w-9 rounded-full object-cover" />
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#B57A2B] sm:text-sm">
              Learn • Create • Empower
            </p>
          </div>

          <h1 className="heading-font leading-[0.95]">
            <span className="block text-5xl font-bold tracking-wide text-[#2D2D2D] sm:text-6xl lg:text-7xl">
              SOWTHAS
            </span>
            <span className="mt-3 block text-3xl font-medium italic text-[#B57A2B] sm:text-4xl lg:text-5xl">
              Fashion Academy
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-gray-600 sm:text-lg lg:mx-0">
Transform your creativity into a successful fashion career with practical fashion designing,
            pattern making, garment construction, boutique management, and professional styling
            training from experienced mentors.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#courses"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#C58B35] to-[#A86A16] px-8 py-4 font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:scale-105 sm:px-10"
            >
              Explore Courses
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#C58B35] px-8 py-4 font-semibold text-[#B57A2B] transition hover:bg-[#C58B35] hover:text-white sm:px-10"
            >
              Admission Open
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 rounded-[28px] border border-[#E8D7B5] bg-white/70 p-5 shadow-sm sm:gap-8 lg:max-w-lg">
            {stats.map((item) => (
              <div key={item.label} className="text-center lg:text-left">
                <h2 className="text-2xl font-bold text-[#B57A2B] sm:text-4xl">{item.value}</h2>
                <p className="mt-2 text-sm text-gray-600 sm:text-base">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="w-full max-w-[520px] rounded-[36px] border border-[#E8D7B5] bg-gradient-to-br from-[#FDF8EF] to-[#F7EFE2] p-4 shadow-2xl sm:p-5">
            <img
              src={heroImage}
              alt="SOWTHAS Fashion Academy graduation day"
              className="h-[320px] w-full rounded-[28px] bg-white object-contain object-center sm:h-[420px] lg:h-[500px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
