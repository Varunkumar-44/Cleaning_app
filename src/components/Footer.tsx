import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer>
      {/* WATERMARK STRIP */}
      <div className="w-full bg-[#0D2B4E] h-[36px] overflow-hidden flex items-center relative border-b border-[rgba(255,255,255,0.05)]">
        <div className="whitespace-nowrap inline-block animate-[marquee_20s_linear_infinite]">
          {Array(10)
            .fill("Noor Alfaz Cleaning Services L.L.C.  •  ")
            .map((text, i) => (
              <span
                key={i}
                className="text-[rgba(255,255,255,0.25)] text-[11px] tracking-[0.05em] mx-1 font-display"
              >
                {text}
              </span>
            ))}
        </div>
      </div>

      {/* MAIN FOOTER BODY */}
      <div className="bg-[#0D2B4E] pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* COLUMN 1 - Brand */}
            <div>
              <img
                src="/logo.png"
                alt="Noor Alfaz Logo"
                className="h-[44px] brightness-0 invert object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  target.nextElementSibling?.classList.remove("hidden");
                }}
              />
              <span className="hidden font-display font-bold text-white text-xl">
                Noor Alfaz
              </span>
              <p className="text-[#3A8C3F] font-body font-semibold text-[13px] tracking-[0.15em] mt-3 uppercase">
                CLEAN SPACES. BETTER PLACES.
              </p>
              <p className="text-[rgba(255,255,255,0.65)] font-body text-[14px] mt-4 max-w-[280px] leading-relaxed">
                Professional cleaning services across Dubai. Reliable, thorough,
                and trusted by hundreds of clients.
              </p>
            </div>

            {/* COLUMN 2 - Quick Links */}
            <div>
              <h3 className="text-white font-display font-semibold text-[15px] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {[
                  { name: "Home", path: "/" },
                  { name: "About Us", path: "/about" },
                  { name: "Services", path: "/services" },
                  { name: "Contact Us", path: "/contact" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-[rgba(255,255,255,0.65)] font-body text-[14px] hover:text-[#3A8C3F] transition-colors flex items-center"
                    >
                      <span className="mr-2 text-[16px] leading-none">›</span>{" "}
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 3 - Contact Info */}
            <div>
              <h3 className="text-white font-display font-semibold text-[15px] mb-4">
                Get In Touch
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin className="text-[#3A8C3F] w-4 h-4 mt-1 mr-3 flex-shrink-0" />
                  <span className="text-[rgba(255,255,255,0.65)] font-body text-[14px] leading-relaxed">
                    Office #106-88, Al Garhoud Center, Startup Router Business
                    Center L.L.C, Abdul Shukar, Dubai UAE, {" "}
                    <span className="whitespace-nowrap">PO Box: 36868</span>
                  </span>
                </li>
                <li className="flex items-center">
                  <Phone className="text-[#3A8C3F] w-4 h-4 mr-3 flex-shrink-0" />
                  <a
                    href="tel:+971556578099"
                    className="text-[rgba(255,255,255,0.65)] font-body text-[14px] hover:text-[#3A8C3F]"
                  >
                    +971 55 657 8099
                  </a>
                </li>
                <li className="flex items-center">
                  <Mail className="text-[#3A8C3F] w-4 h-4 mr-3 flex-shrink-0" />
                  <a
                    href="mailto:info@nooralfaz.com"
                    className="text-[rgba(255,255,255,0.65)] font-body text-[14px] hover:text-[#3A8C3F]"
                  >
                    info@nooralfaz.com
                  </a>
                </li>
                <li className="flex items-center">
                  <Globe className="text-[#3A8C3F] w-4 h-4 mr-3 flex-shrink-0" />
                  <a
                    href="https://www.nooralfaz.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[rgba(255,255,255,0.65)] font-body text-[14px] hover:text-[#3A8C3F]"
                  >
                    www.nooralfaz.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM BAR */}
      <div className="bg-[#0D2B4E] border-t border-[rgba(255,255,255,0.1)] py-5">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[rgba(255,255,255,0.4)] font-body text-[13px] text-center md:text-left">
            © 2026 Noor Alfaz Cleaning Services L.L.C. All rights reserved.
          </p>
          <p className="text-[rgba(255,255,255,0.4)] font-body text-[13px]">
            Dubai, UAE{" "}
            <span dangerouslySetInnerHTML={{ __html: "&#x1F1E6;&#x1F1EA;" }} />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
