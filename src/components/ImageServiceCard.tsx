import React from "react";
import { Link } from "react-router-dom";

interface ImageServiceCardProps {
  title: string;
  tag: string;
  image: string;
  desc: string;
  features: string[];
}

const ImageServiceCard: React.FC<ImageServiceCardProps> = ({
  title,
  tag,
  image,
  desc,
  features,
}) => {
  return (
    <div className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#E8F0E9] group flex flex-col">
      <div className="h-[220px] w-full overflow-hidden relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur pointer-events-none rounded-full px-3 py-1 text-[#3A8C3F] text-[12px] font-semibold uppercase tracking-wide">
          {tag}
        </div>
      </div>

      <div className="p-7 flex flex-col flex-grow">
        <div className="inline-block bg-[#E8F0E9] text-[#3A8C3F] text-[12px] font-semibold uppercase tracking-wide rounded-full px-3 py-1 mb-4 self-start">
          {tag}
        </div>

        <h3 className="font-display font-bold text-[#0D2B4E] text-[22px] mb-2">
          {title}
        </h3>

        <p className="font-body text-[#6B7A8D] text-[15px] mb-5 leading-relaxed">
          {desc}
        </p>

        <ul className="space-y-2 mb-8 flex-grow">
          {features.map((feature, idx) => (
            <li
              key={idx}
              className="flex items-start text-[#6B7A8D] font-body text-[14px]"
            >
              <span
                className="text-[#3A8C3F] mr-2 mt-0.5 flex-shrink-0"
                dangerouslySetInnerHTML={{ __html: "&#x2713;" }}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="inline-flex items-center text-[#3A8C3F] font-body font-semibold text-[15px] hover:underline mt-auto group/link"
        >
          Learn More{" "}
          <span className="ml-1 group-hover/link:translate-x-1 transition-transform duration-200">
            →
          </span>
        </Link>
      </div>
    </div>
  );
};

export default ImageServiceCard;
