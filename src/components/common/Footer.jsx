import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";

const quickLinks = ["Home", "About", "Courses", "Gallery", "Placements", "Contact"];
const courses = ["Fashion Designing", "Pattern Making", "Garment Construction", "Boutique Management"];
const socialIcons = [FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn];

export default function Footer() {
  return (
    <footer className="bg-[#1F1A13] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr_1.2fr] lg:gap-14">
          <div>
            <h2 className="heading-font text-4xl text-[#D4AF37]">SOWTHAS</h2>
            <p className="mt-4 leading-8 text-gray-300">
              SOWTHAS Fashion Academy empowers aspiring designers with industry-focused education,
              practical training, and career opportunities.
            </p>
            <div className="mt-8 flex gap-4">
              {socialIcons.map((Icon, index) => (
                <button key={index} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C58B2B] transition hover:scale-110" aria-label="Social media link">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="heading-font mb-6 text-2xl text-[#D4AF37]">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((item) => (
                <li key={item} className="flex cursor-pointer items-center gap-2 text-gray-300 transition hover:text-[#D4AF37]">
                  <ArrowRight size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="heading-font mb-6 text-2xl text-[#D4AF37]">Courses</h3>
            <ul className="space-y-4">
              {courses.map((course) => (
                <li key={course} className="flex cursor-pointer items-center gap-2 text-gray-300 transition hover:text-[#D4AF37]">
                  <ArrowRight size={16} />
                  {course}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="heading-font mb-6 text-2xl text-[#D4AF37]">Contact</h3>
            <div className="space-y-5">
              <div className="flex gap-3">
                <Phone className="shrink-0 text-[#D4AF37]" />
                <span className="text-gray-300">+91 XXXXX XXXXX</span>
              </div>
              <div className="flex gap-3">
                <Mail className="shrink-0 text-[#D4AF37]" />
                <span className="text-gray-300">info@sowthas.com</span>
              </div>
              <div className="flex gap-3">
                <MapPin className="shrink-0 text-[#D4AF37]" />
                <span className="text-gray-300">Tamil Nadu, India</span>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="mb-3 text-lg">Subscribe</h4>
              <div className="flex overflow-hidden rounded-full bg-white">
                <input type="email" placeholder="Your Email" className="min-w-0 flex-1 px-5 py-3 text-black outline-none" />
                <button className="bg-[#C58B2B] px-5 transition hover:bg-[#B07A24]" aria-label="Subscribe">
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:px-6 md:flex-row lg:px-10">
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} SOWTHAS Fashion Academy. All Rights Reserved.</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <span className="cursor-pointer hover:text-white">Privacy Policy</span>
            <span className="cursor-pointer hover:text-white">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
