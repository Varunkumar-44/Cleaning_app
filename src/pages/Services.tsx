import ImageServiceCard from "../components/ImageServiceCard";
import CtaBanner from "../components/CtaBanner";

const Services = () => {
  const services = [
    {
      title: "Residential Deep Cleaning",
      tag: "Home Services",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600",
      desc: "A thorough deep clean of every corner of your home, including hard-to-reach areas that regular cleaning misses.",
      features: [
        "Full kitchen degreasing",
        "Bathroom descaling & sanitizing",
        "Inside cupboards & drawers",
        "Behind & under furniture",
        "Window sills & glass panels",
      ],
    },
    {
      title: "Office & Commercial Cleaning",
      tag: "Commercial",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600",
      desc: "Keep your workspace clean, hygienic and professional — daily, weekly or one-time arrangements available.",
      features: [
        "Workstations & desks",
        "Common areas & lobbies",
        "Pantry & kitchenette",
        "Restroom sanitization",
        "Waste management",
      ],
    },
    {
      title: "Move-In / Move-Out Cleaning",
      tag: "Specialized",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600",
      desc: "Handing over or receiving a property? Our move cleaning ensures every inch is spotless and ready.",
      features: [
        "Full property top-to-bottom",
        "Appliance interiors",
        "Wall mark removal",
        "Floor polishing",
        "Final inspection walkthrough",
      ],
    },
    {
      title: "Post-Construction Cleaning",
      tag: "Specialized",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600",
      desc: "Remove dust, debris and construction residue with our specialized post-construction team.",
      features: [
        "Dust removal from all surfaces",
        "Paint splatter cleaning",
        "Window & glass polishing",
        "Tile & grout scrubbing",
        "Waste disposal",
      ],
    },
    {
      title: "Sofa & Upholstery Cleaning",
      tag: "Add-On Service",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
      desc: "Professional fabric and leather sofa cleaning using steam and dry methods to remove stains and allergens.",
      features: [
        "Steam extraction method",
        "Stain pre-treatment",
        "Deodorizing treatment",
        "Fabric protection spray",
        "Same-day drying option",
      ],
    },
    {
      title: "Carpet & Floor Care",
      tag: "Add-On Service",
      image:
        "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600",
      desc: "Restore your carpets and floors to a like-new condition with our deep extraction and polishing service.",
      features: [
        "Hot water extraction",
        "Stain removal treatment",
        "Marble & tile polishing",
        "Hardwood floor care",
        "Anti-slip treatment",
      ],
    },
  ];

  return (
    <div className="w-full">
      {/* SECTION 1 - PAGE HERO */}
      <section className="bg-[#F7F9FC] py-24 px-4 md:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="font-body text-[14px] text-[#6B7A8D] tracking-wide mb-4">
            Home / Services
          </div>
          <h1 className="font-display font-extrabold text-[#0D2B4E] text-[36px] md:text-[48px] leading-[1.2] mb-6">
            Our Cleaning Services
          </h1>
          <p className="font-body text-[#6B7A8D] text-[18px] leading-relaxed max-w-2xl mx-auto">
            Professional, thorough and tailored — for every space in Dubai
          </p>
        </div>
      </section>

      {/* SECTION 2 - SERVICES GRID */}
      <section className="bg-white py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ImageServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 - BOOKING CTA */}
      <div className="max-w-7xl mx-auto pb-12">
        <CtaBanner
          title="Not Sure Which Service You Need?"
          subtitle="Contact us and we'll recommend the perfect package for your space and budget."
          btnText="Contact Us Now"
          btnHref="/contact"
        />
      </div>
    </div>
  );
};

export default Services;
