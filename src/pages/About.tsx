import SectionHeading from "../components/SectionHeading";
import CtaBanner from "../components/CtaBanner";

const About = () => {
  return (
    <div className="w-full">
      {/* SECTION 1 - PAGE HERO */}
      <section className="bg-[#F7F9FC] py-24 px-4 md:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="font-body text-[14px] text-[#6B7A8D] tracking-wide mb-4">
            Home / About Us
          </div>
          <h1 className="font-display font-extrabold text-[#0D2B4E] text-[36px] md:text-[48px] leading-[1.2] mb-6">
            About Noor Alfaz Cleaning Services
          </h1>
          <p className="font-body text-[#6B7A8D] text-[18px] leading-relaxed">
            Delivering trusted cleaning excellence across Dubai since day one.
          </p>
        </div>
      </section>

      {/* SECTION 2 - OUR STORY */}
      <section className="bg-white py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2">
            <div className="w-full aspect-[3/4] bg-[#E8F0E9] rounded-3xl overflow-hidden shadow-xl relative">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600"
                alt="Our Cleaning Team Story"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <SectionHeading
              label="Our Story"
              title="Built on Trust, Delivered with Care"
              subtitle=""
            />

            <div className="font-body text-[#6B7A8D] text-[16px] leading-relaxed space-y-6">
              <p>
                Noor Alfaz Cleaning Services was founded with a simple mission:
                to provide reliable, high-quality cleaning solutions to homes
                and businesses across Dubai. What started as a small team has
                grown into a trusted name in the UAE cleaning industry.
              </p>
              <p>
                We believe that a clean space leads to a better life. That's why
                we invest in professional training, premium eco-friendly
                products, and exceptional customer service — because you deserve
                nothing less.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 pt-10 border-t border-[#E8F0E9]">
              <div>
                <div className="font-display font-extrabold text-[#0D2B4E] text-[32px] md:text-[36px]">
                  500+
                </div>
                <div className="font-body text-[#3A8C3F] text-[14px] font-semibold mt-1">
                  Happy Clients
                </div>
              </div>
              <div>
                <div
                  className="font-display font-extrabold text-[#0D2B4E] text-[32px] md:text-[36px]"
                  dangerouslySetInnerHTML={{ __html: "5&#x2605;" }}
                />
                <div className="font-body text-[#3A8C3F] text-[14px] font-semibold mt-1">
                  Average Rating
                </div>
              </div>
              <div>
                <div className="font-display font-extrabold text-[#0D2B4E] text-[32px] md:text-[36px]">
                  3+
                </div>
                <div className="font-body text-[#3A8C3F] text-[14px] font-semibold mt-1">
                  Years of Service
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - OUR VALUES */}
      <section className="bg-[#F7F9FC] py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            align="center"
            label="What Drives Us"
            title="Our Core Values"
            subtitle=""
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white border border-[#E8F0E9] rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div
                className="text-4xl mb-6"
                dangerouslySetInnerHTML={{ __html: "&#x1F33F;" }}
              />
              <h3 className="font-display font-bold text-[#0D2B4E] text-[20px] mb-3">
                Eco-Conscious
              </h3>
              <p className="font-body text-[#6B7A8D] text-[15px] leading-relaxed">
                We use only environmentally safe, biodegradable cleaning
                products.
              </p>
            </div>

            <div className="bg-white border border-[#E8F0E9] rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div
                className="text-4xl mb-6"
                dangerouslySetInnerHTML={{ __html: "&#x1F91D;" }}
              />
              <h3 className="font-display font-bold text-[#0D2B4E] text-[20px] mb-3">
                Client-First
              </h3>
              <p className="font-body text-[#6B7A8D] text-[15px] leading-relaxed">
                Every decision we make is guided by what's best for our clients.
              </p>
            </div>

            <div className="bg-white border border-[#E8F0E9] rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div
                className="text-4xl mb-6"
                dangerouslySetInnerHTML={{ __html: "&#x2B50;" }}
              />
              <h3 className="font-display font-bold text-[#0D2B4E] text-[20px] mb-3">
                Excellence Always
              </h3>
              <p className="font-body text-[#6B7A8D] text-[15px] leading-relaxed">
                We set high standards and hold ourselves accountable to them
                every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 - CTA BANNER */}
      <div className="max-w-7xl mx-auto pb-12 mt-12">
        <CtaBanner />
      </div>
    </div>
  );
};

export default About;
