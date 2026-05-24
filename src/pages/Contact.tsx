import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Add logic here to clear fields or actually submit the form
  };

  return (
    <div className="w-full">
      {/* SECTION 1 - PAGE HERO */}
      <section className="bg-[#F7F9FC] py-24 px-4 md:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="font-body text-[14px] text-[#6B7A8D] tracking-wide mb-4">
            Home / Contact Us
          </div>
          <h1 className="font-display font-extrabold text-[#0D2B4E] text-[36px] md:text-[48px] leading-[1.2] mb-6">
            Contact Us
          </h1>
          <p className="font-body text-[#6B7A8D] text-[18px] leading-relaxed max-w-2xl mx-auto">
            We're here to help — reach out anytime
          </p>
        </div>
      </section>

      {/* SECTION 2 - CONTACT SPLIT LAYOUT */}
      <section className="bg-white py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* LEFT - CONTACT FORM */}
          <div className="w-full lg:w-[60%]">
            <div className="bg-white border border-[#E8F0E9] rounded-[24px] p-8 md:p-10 shadow-sm">
              <h2 className="font-display font-bold text-[#0D2B4E] text-[24px] mb-8">
                Send Us a Message
              </h2>

              {isSubmitted ? (
                <div className="bg-[#E8F0E9] border border-[#3A8C3F] rounded-xl p-5 text-[#3A8C3F] font-body text-[15px] flex items-center">
                  <span
                    className="text-xl mr-3"
                    dangerouslySetInnerHTML={{ __html: "&#x2713;" }}
                  />
                  Thank you! We'll get back to you within 2 hours.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block font-body font-semibold text-[14px] text-[#0D2B4E] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white border border-[#E8F0E9] rounded-xl px-4 py-3 font-body text-[15px] text-[#0D2B4E] focus:outline-none focus:border-[#3A8C3F] focus:ring-2 focus:ring-[#E8F0E9] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block font-body font-semibold text-[14px] text-[#0D2B4E] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full bg-white border border-[#E8F0E9] rounded-xl px-4 py-3 font-body text-[15px] text-[#0D2B4E] focus:outline-none focus:border-[#3A8C3F] focus:ring-2 focus:ring-[#E8F0E9] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block font-body font-semibold text-[14px] text-[#0D2B4E] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+971 XX XXX XXXX"
                      required
                      className="w-full bg-white border border-[#E8F0E9] rounded-xl px-4 py-3 font-body text-[15px] text-[#0D2B4E] focus:outline-none focus:border-[#3A8C3F] focus:ring-2 focus:ring-[#E8F0E9] transition-all placeholder:text-[#6B7A8D]/50"
                    />
                  </div>

                  <div>
                    <label className="block font-body font-semibold text-[14px] text-[#0D2B4E] mb-1.5">
                      Service Required
                    </label>
                    <select className="w-full bg-white border border-[#E8F0E9] rounded-xl px-4 py-3 font-body text-[15px] text-[#0D2B4E] focus:outline-none focus:border-[#3A8C3F] focus:ring-2 focus:ring-[#E8F0E9] transition-all">
                      <option value="">Select a service...</option>
                      <option value="Residential Cleaning">
                        Residential Cleaning
                      </option>
                      <option value="Office Cleaning">Office Cleaning</option>
                      <option value="Move-In/Out Cleaning">
                        Move-In/Out Cleaning
                      </option>
                      <option value="Post-Construction">
                        Post-Construction
                      </option>
                      <option value="Sofa & Upholstery">
                        Sofa & Upholstery
                      </option>
                      <option value="Carpet & Floor Care">
                        Carpet & Floor Care
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-body font-semibold text-[14px] text-[#0D2B4E] mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full bg-white border border-[#E8F0E9] rounded-xl px-4 py-3 font-body text-[15px] text-[#0D2B4E] focus:outline-none focus:border-[#3A8C3F] focus:ring-2 focus:ring-[#E8F0E9] transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0D2B4E] text-white py-4 rounded-xl font-display font-semibold text-[16px] hover:bg-[#3A8C3F] transition-colors duration-300"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT - CONTACT INFO */}
          <div className="w-full lg:w-[40%] space-y-4">
            <div className="bg-[#F7F9FC] rounded-2xl p-6 flex gap-5 items-start border border-[#E8F0E9]">
              <div className="bg-[#E8F0E9] text-[#3A8C3F] rounded-xl p-3 flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-[16px] text-[#0D2B4E] mb-2">
                  Our Office
                </h3>
                <p className="font-body text-[#6B7A8D] text-[15px] leading-relaxed">
                  Office #106-88, Al Garhoud Center, Startup Router Business
                  Center L.L.C, Abdul Shukar, Dubai, UAE — PO Box: 36868
                </p>
              </div>
            </div>

            <div className="bg-[#F7F9FC] rounded-2xl p-6 flex gap-5 items-start border border-[#E8F0E9]">
              <div className="bg-[#E8F0E9] text-[#3A8C3F] rounded-xl p-3 flex-shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-[16px] text-[#0D2B4E] mb-2">
                  Call Us
                </h3>
                <a
                  href="tel:+971556578099"
                  className="font-body text-[#6B7A8D] text-[15px] hover:text-[#3A8C3F] transition-colors"
                >
                  +971 55 657 8099
                </a>
              </div>
            </div>

            <div className="bg-[#F7F9FC] rounded-2xl p-6 flex gap-5 items-start border border-[#E8F0E9]">
              <div className="bg-[#E8F0E9] text-[#3A8C3F] rounded-xl p-3 flex-shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-[16px] text-[#0D2B4E] mb-2">
                  Email Us
                </h3>
                <a
                  href="mailto:info@nooralfaz.com"
                  className="font-body text-[#6B7A8D] text-[15px] hover:text-[#3A8C3F] transition-colors"
                >
                  info@nooralfaz.com
                </a>
              </div>
            </div>

            <div className="bg-[#F7F9FC] rounded-2xl p-6 flex gap-5 items-start border border-[#E8F0E9]">
              <div className="bg-[#E8F0E9] text-[#3A8C3F] rounded-xl p-3 flex-shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-[16px] text-[#0D2B4E] mb-2">
                  Working Hours
                </h3>
                <p className="font-body text-[#6B7A8D] text-[15px] leading-relaxed whitespace-pre-line">
                  Monday – Saturday: 8:00 AM – 8:00 PM
                  <br />
                  Sunday: 9:00 AM – 6:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - MAP EMBED */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <h2 className="font-display font-bold text-[28px] text-[#0D2B4E] text-center mb-8">
          Find Us
        </h2>
        <div className="w-full rounded-[24px] overflow-hidden shadow-sm border border-[#E8F0E9]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.5!2d55.3500!3d25.2350!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAl+Garhoud+Center+Dubai!5e0!3m2!1sen!2sae!4v1"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="Office Location Map"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
