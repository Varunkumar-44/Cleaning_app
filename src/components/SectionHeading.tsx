import React from "react";

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle: string;
  align?: "left" | "center";
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  align = "left",
}) => {
  return (
    <div className={`mb-12 ${align === "center" ? "mx-auto text-center" : ""}`}>
      <div className="text-[#3A8C3F] font-body font-semibold text-[12px] tracking-[0.12em] uppercase mb-2">
        {label}
      </div>
      <h2 className="text-[#0D2B4E] font-display font-bold text-[28px] md:text-[36px] leading-[1.2] mb-4">
        {title}
      </h2>
      <p
        className={`text-[#6B7A8D] font-body font-normal text-[16px] leading-relaxed max-w-[560px] ${align === "center" ? "mx-auto" : ""}`}
      >
        {subtitle}
      </p>
    </div>
  );
};

export default SectionHeading;
