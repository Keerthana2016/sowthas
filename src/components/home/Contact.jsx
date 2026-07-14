import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

const contactItems = [
  { icon: Phone, title: "Phone", value: "+91 XXXXX XXXXX" },
  { icon: Mail, title: "Email", value: "info@sowthas.com" },
  { icon: MapPin, title: "Address", value: "SOWTHAS Fashion Academy, Tamil Nadu, India" },
  { icon: Clock, title: "Working Hours", value: "Monday - Saturday, 9:00 AM - 6:00 PM" },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#FFFDF9] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[6px] text-[#C58B2B] sm:tracking-[8px]">
            Contact Us
          </p>
          <h2 className="heading-font text-4xl text-[#2B2B2B] sm:text-5xl">We'd Love To Hear From You</h2>
          <p className="mx-auto mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            Have questions about our courses? Reach out to us and our admission team will help
            you choose the right program.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-5 rounded-3xl bg-white p-6 shadow-md">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C58B2B]/10">
                    <Icon className="text-[#C58B2B]" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold sm:text-xl">{item.title}</h3>
                    <p className="mt-1 leading-7 text-gray-600">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[32px] bg-white p-6 shadow-xl sm:p-8 lg:p-10"
          >
            <h3 className="heading-font mb-8 text-3xl">Send Us A Message</h3>
            <div className="grid gap-5 sm:grid-cols-2">
              <input type="text" placeholder="Your Name" className="w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-[#C58B2B]" />
              <input type="email" placeholder="Email Address" className="w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-[#C58B2B]" />
              <input type="tel" placeholder="Phone Number" className="w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-[#C58B2B] sm:col-span-2" />
              <textarea rows={5} placeholder="Your Message" className="w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-[#C58B2B] sm:col-span-2" />
              <button type="button" className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#C58B2B] py-4 font-semibold text-white transition hover:bg-[#A97420] sm:col-span-2">
                <Send size={18} />
                Send Message
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
