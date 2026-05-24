import React from "react";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  description,
  features,
}) => {
  return (
    <div className="bg-white border border-[#E8F0E9] rounded-2xl p-8 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
      <div className="bg-[#E8F0E9] rounded-xl w-14 h-14 flex items-center justify-center text-2xl mb-6">
        {icon}
      </div>
      <h3 className="font-display font-semibold text-[#0D2B4E] text-[20px]">
        {title}
      </h3>
      <p className="font-body text-[#6B7A8D] text-[14px] mt-2 mb-4 leading-relaxed">
        {description}
      </p>
      <ul className="space-y-2">
        {features.map((feature, index) => (
          <li
            key={index}
            className="flex items-start text-[#6B7A8D] font-body text-[14px]"
          >
            <span
              className="text-[#3A8C3F] mr-2 flex-shrink-0"
              dangerouslySetInnerHTML={{ __html: "&#x2713;" }}
            />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServiceCard;
