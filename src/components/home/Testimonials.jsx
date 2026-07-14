import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import student1 from "../../assets/sowthas/certificate-10.jpg";
import student2 from "../../assets/sowthas/certificate-11.jpg";
import student3 from "../../assets/sowthas/certificate-12.jpg";

const testimonials = [
  {
    name: "SOWTHAS Student",
    course: "Fashion Designing",
    image: student1,
    review: "The practical classes and faculty support helped me understand pattern making, stitching, and design finishing with confidence.",
  },
  {
    name: "SOWTHAS Graduate",
    course: "Boutique Management",
    image: student2,
    review: "The academy gave useful hands-on training and guidance to improve my skills and prepare for real fashion work.",
  },
  {
    name: "Certified Learner",
    course: "Garment Construction",
    image: student3,
    review: "The trainers explain every step clearly, and the practical sessions make learning comfortable and easy to follow.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[6px] text-[#C58B2B] sm:tracking-[8px]">
            Testimonials
          </p>
          <h2 className="heading-font text-4xl text-[#2B2B2B] sm:text-5xl">What Our Students Say</h2>
          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            Hear from students who improved their fashion skills through practical training,
            mentor support, and certification at SOWTHAS Fashion Academy.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="flex h-full flex-col rounded-3xl border border-[#F0E2CB] bg-[#FFFDF9] p-8 shadow-lg"
            >
              <Quote size={42} className="mb-6 text-[#C58B2B]" />
              <p className="mb-8 flex-1 leading-8 text-gray-600">“{item.review}”</p>
              <div className="mb-5 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={18} fill="#D4AF37" color="#D4AF37" />
                ))}
              </div>
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="h-14 w-14 rounded-full border-2 border-[#C58B2B] object-cover" />
                <div>
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-sm text-[#B57A2B]">{item.course}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
