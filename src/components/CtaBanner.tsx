import React from "react";
import { Link } from "react-router-dom";

interface CtaBannerProps {
  title?: string;
  subtitle?: string;
  btnText?: string;
  btnHref?: string;
}

const CtaBanner: React.FC<CtaBannerProps> = ({
  title = "Ready for a Cleaner Space?",
  subtitle = "Get in touch today for a free consultation and customized quote.",
  btnText = "Get a Free Quote",
  btnHref = "/contact",
}) => {
  return (
    <div className="bg-[#0D2B4E] py-16 rounded-3xl mx-4 md:mx-8 mb-16 text-center shadow-lg">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-display font-bold text-white text-[28px] md:text-[36px] mb-4">
          {title}
        </h2>
        <p className="font-body text-[rgba(255,255,255,0.7)] text-[16px] mb-8">
          {subtitle}
        </p>
        <Link
          to={btnHref}
          className="inline-block bg-[#3A8C3F] text-white px-10 py-4 rounded-lg text-lg font-semibold hover:brightness-110 transition-all duration-200"
        >
          {btnText}
        </Link>
        <div className="mt-6 text-[rgba(255,255,255,0.5)] font-body text-sm">
          📞 Call us:{" "}
          <a
            href="tel:+971556578099"
            className="hover:text-white transition-colors"
          >
            +971 55 657 8099
          </a>
        </div>
      </div>
    </div>
  );
};

export default CtaBanner;
