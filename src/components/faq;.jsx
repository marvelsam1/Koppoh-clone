import React, { useState } from "react";

const FAQ_DATA = [
  {
    q: "What is Koppoh?",
    a: "Koppoh is a platform dedicated to automating services, and providing businesses with the tools to independently generate essential fundraising documents and seamlessly connect with potential investors.",
  },
  {
    q: "What set Koppoh aprt from other platforms?",
    a: "Koppoh not only offers a template library for document creation but also provides comprehensive financial advisory services and facilitates direct connections with investors, making it an all-encompassing solution for businesses seeking financial support.",
  },
  {
    q: "What services does Koppoh provides?",
    a: "Koppoh offers services the following services: o Capital raising (a direct connection with investors) o Financial advisory (including pitch deck templates, custom business plans, financial models, valuations, teaser templates, and custom capital tables).",
  },
  {
    q: "How does Koppoh support businesses in their financial inrteractions?",
    a: "Koppoh's goal is to be a one-stop platform for financial interactions. From preparing fundraising documents to connecting with investors, we aim to provide businesses with a comprehensive suite of services.",
  },
  {
    q: "How can I access Koppoh's services?",
    a: "To access Koppoh's services, you need to create an account on our platform, complete the onboarding process, and start utilising our template library and advisory services.",
  },
];

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState(0); // open first by default

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-300 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left image / illustration */}
          <div className="">
            <h1 className="text-4xl font-semibold">FAQ</h1>
            <p>
              We have diverse, motivated investors with unique insights and
              preferences for your business.
            </p>
          </div>

          {/* Right accordion */}
          <div className="">
            <div data-aos="fade-up" className="space-y-4">
              {FAQ_DATA.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className=" border-b border-b-gray-200  overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggle(idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      className="w-full flex cursor-pointer items-center justify-between p-4 md:p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1c6226]/40"
                    >
                      <span className="flex-1 text-sm md:text-base font-medium text-gray-800">
                        {item.q}
                      </span>

                      <svg
                        className={`w-5 h-5 ml-4 text-gray-400 transform transition-transform duration-200 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden
                      >
                        <path
                          d="M5 8l5 5 5-5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <div
                      id={`faq-panel-${idx}`}
                      className={`px-4 md:px-5 pb-4 md:pb-5 transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden ${
                        isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      }`}
                      style={{ willChange: "max-height, opacity" }}
                    >
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
