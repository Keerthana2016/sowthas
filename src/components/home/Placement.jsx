import { motion } from "framer-motion";
import { Briefcase, Users, Award, Building2, Star } from "lucide-react";
import certificate3 from "../../assets/sowthas/certificate-3.jpg";
import certificate5 from "../../assets/sowthas/certificate-5.jpg";
import certificate8 from "../../assets/sowthas/certificate-8.jpg";

const stats = [
  { icon: Users, number: "1000+", title: "Students Trained" },
  { icon: Briefcase, number: "95%", title: "Career Support" },
  { icon: Award, number: "500+", title: "Certified Students" },
  { icon: Building2, number: "10+", title: "Years of Excellence" },
];

const students = [
  {
    name: "Certified Graduate",
    role: "Fashion Designing",
    company: "SOWTHAS Fashion Academy",
    image: certificate3,
  },
  {
    name: "Successful Student",
    role: "Pattern Making",
    company: "SOWTHAS Fashion Academy",
    image: certificate5,
  },
  {
    name: "Proud Achiever",
    role: "Garment Construction",
    company: "SOWTHAS Fashion Academy",
    image: certificate8,
  },
];

const companies = ["Boutique", "Designer Studio", "Fashion House", "Textile Unit", "Tailoring Studio"];

export default function Placement() {
  return (
    <section id="placement" className="bg-[#FFF9F2] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[6px] text-[#C58B2B] sm:tracking-[8px]">
            Student Success
          </p>
          <h2 className="heading-font text-4xl text-[#2C2C2C] sm:text-5xl">Your Career Begins Here</h2>
          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            We don&apos;t just teach fashion—we prepare students for successful careers through
            practical learning, mentorship, certification, and dedicated placement support.
          </p>
        </motion.div>

        <div className="mb-20 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="rounded-3xl bg-white p-8 text-center shadow-lg"
              >
                <Icon size={42} className="mx-auto mb-5 text-[#C58B2B]" />
                <h3 className="text-4xl font-bold text-[#B8860B] sm:text-5xl">{item.number}</h3>
                <p className="mt-4 text-gray-600">{item.title}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mb-20 grid gap-8 lg:grid-cols-3">
          {students.map((student, index) => (
            <motion.div
              key={student.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.12 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl bg-white shadow-xl"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={student.image}
                  alt={student.name}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-110"
                />
              </div>

              <div className="p-8">
                <h3 className="heading-font text-2xl">{student.name}</h3>
                <p className="mt-2 text-[#C58B2B]">{student.role}</p>
                <p className="mt-4 text-gray-600">Certified at</p>
                <p className="font-semibold">{student.company}</p>
                <div className="mt-5 flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={18} fill="#D4AF37" color="#D4AF37" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <h3 className="heading-font mb-10 text-3xl">Career Opportunities</h3>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {companies.map((company) => (
              <div key={company} className="rounded-2xl border border-[#E7D9C1] bg-white p-6 text-center shadow-sm transition hover:shadow-lg sm:p-8">
                <Building2 size={36} className="mx-auto mb-3 text-[#C58B2B]" />
                <p className="font-medium text-gray-700">{company}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
