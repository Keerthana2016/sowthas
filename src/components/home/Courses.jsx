import { motion } from "framer-motion";
import { Scissors, Shirt, Ruler, Briefcase, Sparkles, Award } from "lucide-react";

const courses = [
  {
    icon: Shirt,
    title: "Fashion Designing",
    duration: "6 Months",
    level: "Beginner",
    description: "Master fashion illustration, fabric knowledge, styling, and garment design.",
  },
  {
    icon: Ruler,
    title: "Pattern Making",
    duration: "3 Months",
    level: "Intermediate",
    description: "Learn professional drafting, measurements, and industrial pattern creation.",
  },
  {
    icon: Scissors,
    title: "Garment Construction",
    duration: "12 Months",
    level: "Professional",
    description: "Hands-on sewing, finishing, industrial machines, and garment production.",
  },
  {
    icon: Briefcase,
    title: "Boutique Management",
    duration: "2 Months",
    level: "Business",
    description: "Start and manage your own boutique with branding and marketing knowledge.",
  },
  {
    icon: Sparkles,
    title: "Bridal Wear Design",
    duration: "4 Months",
    level: "Advanced",
    description: "Create designer bridal collections, lehengas, blouses and couture garments.",
  },
  {
    icon: Award,
    title: "Advanced Tailoring",
    duration: "5 Months",
    level: "Professional",
    description: "Professional tailoring techniques for men, women and kids fashion.",
  },
];

export default function Courses() {
  return (
    <section id="courses" className="bg-gradient-to-b from-[#FFFDF9] to-[#F9F4EC] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[6px] text-[#C58B2B] sm:tracking-[8px]">
            Our Courses
          </p>
          <h2 className="heading-font text-4xl text-[#2C2C2C] sm:text-5xl">
            Learn Fashion From Industry Experts
          </h2>
          <p className="mx-auto mt-5 text-base leading-8 text-gray-600 sm:text-lg">
            Explore professionally designed fashion programs combining creativity, practical
            workshops, industry exposure, and career guidance.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F0E2CB] bg-white shadow-lg"
              >
                <div className="flex h-52 items-center justify-center bg-gradient-to-br from-[#F7E7CE] to-[#FFF8EF]">
                  <div className="text-center">
                    <Icon size={55} className="mx-auto mb-3 text-[#C58B2B]" />
                    <p className="font-semibold text-[#C58B2B]">Course Image</p>
                    <p className="text-sm text-gray-500">Replace later</p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="rounded-full bg-[#FFF5E8] px-4 py-1 text-sm text-[#B7791F]">
                      {course.level}
                    </span>
                    <span className="text-sm text-gray-500">{course.duration}</span>
                  </div>

                  <h3 className="heading-font mb-4 text-2xl text-[#2C2C2C]">{course.title}</h3>
                  <p className="mb-7 flex-1 leading-7 text-gray-600">{course.description}</p>

                  <button className="w-full rounded-full bg-[#C58B2B] py-3 font-medium text-white transition hover:bg-[#AA741D]">
                    Know More
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <button className="rounded-full border-2 border-[#C58B2B] px-10 py-4 font-semibold text-[#C58B2B] transition hover:bg-[#C58B2B] hover:text-white">
            View All Courses
          </button>
        </motion.div>
      </div>
    </section>
  );
}
