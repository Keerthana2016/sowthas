import { motion } from "framer-motion";
import classroomTraining from "../../assets/sowthas/classroom-training.jpg";
import classroomPractical from "../../assets/sowthas/classroom-practical.jpg";
import studentGroup from "../../assets/sowthas/student-group-certificates.jpg";
import academyGroup from "../../assets/sowthas/academy-group.jpg";
import graduationGroup from "../../assets/sowthas/hero-graduation.jpg";
import certificate1 from "../../assets/sowthas/certificate-1.jpg";
import certificate2 from "../../assets/sowthas/certificate-2.jpg";
import certificate4 from "../../assets/sowthas/certificate-4.jpg";
import certificate7 from "../../assets/sowthas/certificate-7.jpg";

const gallery = [
  { image: graduationGroup, title: "Graduation Day Celebration", size: "large" },
  { image: classroomTraining, title: "Classroom Training", size: "small" },
  { image: studentGroup, title: "Student Certification", size: "small" },
  { image: academyGroup, title: "Certificate Distribution", size: "large" },
  { image: certificate1, title: "Achievement Moment", size: "small" },
  { image: classroomPractical, title: "Practical Fashion Session", size: "large" },
  { image: certificate2, title: "Student Success", size: "small" },
  { image: certificate4, title: "Recognition Ceremony", size: "small" },
  { image: certificate7, title: "Proud Graduate", size: "large" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-4xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[6px] text-[#C58B2B]">Gallery</p>
          <h2 className="heading-font text-4xl text-[#2B2B2B] sm:text-5xl">
            Moments of Creativity & Achievement
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            Explore real moments from SOWTHAS Fashion Academy, including classroom learning,
            practical sessions, certificate distribution, and graduation celebrations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <motion.div
              key={`${item.title}-${index}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className={`group relative overflow-hidden rounded-[28px] shadow-xl ${
                item.size === "large" ? "h-[380px] sm:h-[420px]" : "h-[320px]"
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="heading-font text-2xl text-white">{item.title}</h3>
                  <p className="mt-2 text-gray-200">SOWTHAS Fashion Academy</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
