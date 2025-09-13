

import React from "react";
import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 flex justify-center">
        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-center">Follow Us</h3>
          <div className="flex space-x-4 justify-center">
            {[
              { Icon: Facebook, link: "#" },
              { Icon: Twitter, link: "#" },
              { Icon: Instagram, link: "#" },
              { Icon: Linkedin, link: "#" },
            ].map(({ Icon, link }, idx) => (
              <motion.a
                key={idx}
                href={link}
                aria-label={`Follow us on social media`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-white/20 rounded-full hover:bg-yellow-300 hover:text-indigo-700 transition-colors"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 mt-8 pt-4 text-center text-sm text-gray-200">
        © {new Date().getFullYear()}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;