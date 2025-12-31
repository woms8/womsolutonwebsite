import React, { useState } from "react";

export default function Faqs({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl p-6 space-y-4">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border rounded-lg shadow-sm overflow-hidden"
        >
          {/* Question */}
          <button
            onClick={() => toggle(index)}
            className="w-full text-left px-6 py-4 bg-blue-50 hover:bg-blue-100 flex justify-between items-center focus:outline-none"
          >
            <span className="font-medium text-gray-800">{faq.question}</span>
            <span className="text-gray-500">
              {openIndex === index ? "−" : "+"}
            </span>
          </button>

          {/* Answer */}
          <div
            className={`px-6 py-4 text-gray-700 transition-max-height duration-300 overflow-hidden ${
              openIndex === index ? "max-h-96" : "max-h-0"
            }`}
          >
            {faq.answer}
          </div>
        </div>
      ))}
    </div>
  );
}
