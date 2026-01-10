import React from "react";
import { FaLinkedin, FaYoutube, FaInstagram } from "react-icons/fa";
import { href } from "react-router-dom";

const Footer = () => {
  const socialLinks = [
    { icon: FaYoutube, size: 40, scale: 1.5, href: "https://youtube.com" },
    { icon: FaLinkedin, scale: 1.5, href: "https://linkedin.com" },
    { icon: FaInstagram, scale: 1.5, href: "https://instagram.com" },
  ];

  return (
    <div className="mx-auto h-full centered-row clash-display py-5 px-4 relative justify-content section-padding bg-black">
      <div className="mx-auto h-full px-4">
        <p
          className="tracking-wide text-medium clash-display text-zinc-400"
          href="#"
        >
          © EV Club, All Right Reserved.{" "}
        </p>
        <div className="hidden md:centered-row gap-6 mt-4">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              className="btn btn-outline-light btn-social btn-sm"
              href={social.href}
            >
              {React.createElement(social.icon, {
                className: "display-1",
                style: { scale: social.scale, size: social.size },
              })}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Footer;
