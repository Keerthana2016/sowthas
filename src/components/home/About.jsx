import { motion } from "framer-motion";
import { GraduationCap, Scissors, Award, Briefcase } from "lucide-react";
import academyImage from "../../assets/sowthas/classroom-training.jpg";

const features = [
  {
    icon: GraduationCap,
    title: "Certified Trainers",
    desc: "Learn from experienced fashion professionals.",
  },
  {
    icon: Scissors,
    title: "Practical Workshops",
    desc: "Hands-on training with modern equipment.",
  },
  {
    icon: Award,
    title: "Recognized Certification",
    desc: "Industry-recognized course completion.",
  },
  {
    icon: Briefcase,
    title: "Placement Support",
    desc: "Career guidance and placement assistance.",
  },
];

function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-[36px] border border-[#E8D7B5] bg-[#FFF9F3] p-4 shadow-2xl sm:p-5">
            <img
              src={academyImage}
              alt="SOWTHAS Fashion Academy classroom training"
              className="h-[320px] w-full rounded-[28px] object-cover object-center sm:h-[420px] lg:h-[520px]"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[6px] text-[#B57A2B]">About Us</p>

          <h2 className="heading-font text-4xl leading-tight text-[#222] sm:text-5xl">
            Building Future Fashion Designers
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg sm:leading-9">
SOWTHAS Fashion Academy is dedicated to empowering aspiring designers with creativity,
            technical expertise, and real-world industry exposure. Our programs combine classroom
            learning, practical pattern drafting, garment construction, expert mentorship, and
            certification support to help students build confident fashion careers.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#EEE] bg-[#FFFDF9] p-6 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#B57A2B]/10">
                    <Icon size={28} className="text-[#B57A2B]" />
                  </div>
                  <h3 className="text-lg font-semibold sm:text-xl">{item.title}</h3>
                  <p className="mt-3 leading-7 text-gray-600">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <a
            href="#courses"
            className="mt-10 inline-flex w-fit rounded-full bg-gradient-to-r from-[#C58B35] to-[#A86A16] px-8 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:scale-105"
          >
            Learn More
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
