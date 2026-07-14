import { motion } from "framer-motion";
import { Users, Award, Briefcase, BookOpen } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Expert Faculty",
    description: "Learn directly from experienced fashion professionals and mentors.",
  },
  {
    icon: BookOpen,
    title: "Industry Curriculum",
    description: "Updated syllabus covering modern fashion trends and techniques.",
  },
  {
    icon: Award,
    title: "Certification",
    description: "Receive industry-recognized certification after course completion.",
  },
  {
    icon: Briefcase,
    title: "Placement Assistance",
    description: "Career guidance, interview preparation and placement support.",
  },
];

const stats = [
  { number: "1000+", label: "Students Trained" },
  { number: "95%", label: "Placement Success" },
  { number: "10+", label: "Years Experience" },
  { number: "50+", label: "Professional Courses" },
];

function WhyChooseUs() {
  return (
    <section id="why" className="bg-[#FFF9F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[6px] text-[#B57A2B]">Why Choose Us</p>
          <h2 className="heading-font mt-4 text-4xl text-[#222] sm:text-5xl">
            Excellence Beyond Fashion Education
          </h2>
          <p className="mx-auto mt-6 text-base leading-8 text-gray-600 sm:text-lg sm:leading-9">
            We combine creativity, technical expertise and practical experience to help every
            student become a confident fashion professional.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.5 }}
              className="rounded-[28px] bg-white p-8 text-center shadow-lg sm:p-10"
            >
              <h3 className="text-4xl font-bold text-[#B57A2B] sm:text-5xl">{item.number}</h3>
              <p className="mt-4 text-gray-600">{item.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid gap-7 md:grid-cols-2">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-5 rounded-[28px] bg-white p-7 shadow-lg sm:flex-row sm:p-8"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#B57A2B]/10">
                  <Icon size={30} className="text-[#B57A2B]" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-8 text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 rounded-[32px] bg-gradient-to-r from-[#C58B35] to-[#A86A16] p-8 text-white shadow-xl sm:p-10 lg:p-12"
        >
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="heading-font text-3xl sm:text-4xl">Start Your Fashion Journey Today</h2>
              <p className="mt-4 max-w-2xl leading-8 text-white/90">
                Join hundreds of successful students who transformed their passion into a rewarding career.
              </p>
            </div>
            <a
              href="#contact"
              className="rounded-full bg-white px-9 py-4 font-semibold text-[#A86A16] transition hover:scale-105"
            >
              Apply Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
