import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import Button from "../components/Button";
import CtaBanner from "../components/CtaBanner";

const Home = () => {
  return (
    <div className="w-full">
      {/* SECTION 1 - HERO */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 lg:py-0 overflow-hidden bg-white">
        <div
          className="absolute top-0 right-0 w-[60%] h-[80%] bg-gradient-to-bl from-[#E8F0E9] to-transparent clip-diagonal opacity-50 z-0"
          style={{ clipPath: "polygon(100% 0, 100% 100%, 0 0)" }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center relative z-10 w-full">
          {/* Left side */}
          <div className="w-full lg:w-[55%] pr-0 lg:pr-12 text-center lg:text-left mb-12 lg:mb-0">
            <h1 className="font-display font-extrabold text-[#0D2B4E] text-[36px] lg:text-[52px] leading-[1.15] mb-6">
              Professional Cleaning Services for Every Space
            </h1>
            <p className="font-body text-[#6B7A8D] text-[18px] max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              From homes to offices — we deliver spotless results with care,
              precision and eco-friendly solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Button href="/contact" size="lg" variant="primary">
                Get a Free Quote
              </Button>
              <Button href="/services" size="lg" variant="outline">
                Our Services
              </Button>
            </div>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <div className="bg-[#F7F9FC] border border-[#E8F0E9] rounded-full px-4 py-2 font-body font-medium text-[14px] text-[#0D2B4E] flex items-center drop-shadow-sm">
                <span
                  className="text-[#3A8C3F] mr-2 text-lg leading-none"
                  dangerouslySetInnerHTML={{ __html: "&#9733;" }}
                />{" "}
                500+ Happy Clients
              </div>
              <div className="bg-[#F7F9FC] border border-[#E8F0E9] rounded-full px-4 py-2 font-body font-medium text-[14px] text-[#0D2B4E] flex items-center drop-shadow-sm">
                <span
                  className="text-[#3A8C3F] mr-2 text-lg leading-none"
                  dangerouslySetInnerHTML={{ __html: "&#9733;" }}
                />{" "}
                <span
                  dangerouslySetInnerHTML={{ __html: "5&#9733;" }}
                  className="mr-1"
                />{" "}
                Rated Service
              </div>
              <div className="bg-[#F7F9FC] border border-[#E8F0E9] rounded-full px-4 py-2 font-body font-medium text-[14px] text-[#0D2B4E] flex items-center drop-shadow-sm">
                <span
                  className="text-[#3A8C3F] mr-2 text-lg leading-none"
                  dangerouslySetInnerHTML={{ __html: "&#x23F1;" }}
                />{" "}
                Same-Day Available
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="w-full lg:w-[45%] relative">
            <div className="aspect-[4/5] rounded-[24px] bg-gradient-to-b from-[#E8F0E9] to-[#D1E8D3] p-2 relative shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600"
                alt="Cleaning Service Professional"
                className="w-full h-full object-cover rounded-[20px]"
              />
              <div className="absolute -left-4 sm:-left-8 -bottom-6 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3 animate-[fade-in-up_1s_ease-out]">
                <span
                  className="text-2xl"
                  dangerouslySetInnerHTML={{ __html: "&#x1F9F9;" }}
                />
                <span className="font-body font-semibold text-[14px] text-[#0D2B4E]">
                  Eco-Friendly Products
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 - SERVICES STRIP */}
      <section className="bg-[#F7F9FC] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeading
            align="center"
            label="What We Do"
            title="Comprehensive Cleaning Solutions"
            subtitle="Tailored packages for homes, offices, and commercial spaces across Dubai"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            <ServiceCard
              icon="&#x1F3E0;"
              title="Residential Cleaning"
              description="Deep clean your home from top to bottom."
              features={[
                "Living rooms & bedrooms",
                "Kitchen degreasing",
                "Bathroom sanitization",
                "Window & floor polishing",
              ]}
            />
            <ServiceCard
              icon="&#x1F3E2;"
              title="Commercial Cleaning"
              description="Keep your workplace spotless and professional."
              features={[
                "Office spaces",
                "Reception areas",
                "Restroom hygiene",
                "Post-event cleanup",
              ]}
            />
            <ServiceCard
              icon="&#x2728;"
              title="Deep Cleaning"
              description="Intensive cleaning for move-in/move-out or seasonal refresh."
              features={[
                "Behind appliances",
                "Grout & tile scrubbing",
                "Ceiling fans & vents",
                "Cupboard interiors",
              ]}
            />
          </div>

          <div className="text-center mt-12">
            <Button
              href="/services"
              variant="ghost"
              className="font-body font-semibold text-[#3A8C3F] text-[16px]"
            >
              View All Services →
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 3 - WHY CHOOSE US */}
      <section className="bg-white py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-[45%]">
            <SectionHeading
              label="Why Noor Alfaz"
              title="We Don't Just Clean — We Care"
              subtitle="Our commitment goes beyond just wiping surfaces. We are dedicated to providing a safe, hygienic, and welcoming environment for every client we serve."
            />
            <Button href="/about" className="mt-4">
              More About Us
            </Button>
          </div>
          <div className="w-full lg:w-[55%] grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Trained & Vetted Staff",
                desc: "All cleaners are background-checked and professionally trained.",
              },
              {
                title: "Eco-Friendly Products",
                desc: "We use safe, non-toxic cleaning solutions for your family and pets.",
              },
              {
                title: "Flexible Scheduling",
                desc: "Book anytime — mornings, evenings, weekends, same-day available.",
              },
              {
                title: "Satisfaction Guarantee",
                desc: "Not happy? We'll re-clean for free. No questions asked.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-[#F7F9FC] border border-[#E8F0E9] p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <h4 className="font-display font-semibold text-[16px] text-[#0D2B4E] mb-2 flex items-start">
                  <span
                    className="text-[#3A8C3F] mr-2"
                    dangerouslySetInnerHTML={{ __html: "&#x2713;" }}
                  />{" "}
                  {feature.title}
                </h4>
                <p className="font-body text-[14px] text-[#6B7A8D] pl-6 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 - CALL TO ACTION */}
      <div className="max-w-7xl mx-auto pb-12">
        <CtaBanner />
      </div>
    </div>
  );
};

export default Home;
