import React, { useState } from "react";
import { FiStar, FiChevronDown } from "react-icons/fi";
import {
  FaQuestionCircle,
  FaTruck,
  FaCreditCard,
} from "react-icons/fa";

const faqData = {
  "All Questions": {
    icon: <FiStar className="text-yellow-500" />,
    questions: [
      {
        question: "What is Chokadi?",
        answer:
          "Chokadi  is a curated snack box service offering freshly packed snack boxes and cakes for events, offices, and celebrations.",
      },
      {
        question: "What is the minimum order requirement?",
        answer:
          "The minimum order usually starts from 10 boxes. For bulk or custom orders, you can contact our support team.",
      },
    ],
  },

  "General Questions": {
    icon: <FaQuestionCircle className="text-purple-600" />,
    questions: [
      {
        question: "What kind of events is Chokadi available for?",
        answer:
          "Chokadi is available for corporate events, birthdays, weddings, parties, sports events, and more.",
      },
      {
        question: "What is the minimum order requirement?",
        answer: "A minimum of 10 snack boxes is required to place an order.",
      },
    ],
  },

  "Orders and Delivery": {
    icon: <FaTruck className="text-orange-500" />,
    questions: [
      {
        question: "How far in advance should I place my order?",
        answer:
          "Orders must be placed at least 12 hours before the expected delivery or pickup time.",
      },
      {
        question: "Can I schedule delivery?",
        answer:
          "Yes, delivery can be scheduled if requested at least 12 hours in advance.",
      },
    ],
  },

  "Payments, Refunds, and Support": {
    icon: <FaCreditCard className="text-green-600" />,
    questions: [
      {
        question: "Do you provide refunds?",
        answer:
               "Yes, refunds are available in cases of incorrect, damaged, or canceled orders. Contact our support team for further assistance. "     },
      {
        question: "How can I contact for support or Custom Order ?",
        answer:
          "You can reach us via WhatsApp, email, or phone for assistance with orders, customization, or delivery.",
      },
      {
        question: "what if there an issue with my order?",
        answer : "If you encounter any issues, our customer support team is here to assist you. Please contact us via WhatsApp or email immediately. "
      }
    ],
  },
};



const Question = () => {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const categoryKeys = Object.keys(faqData);
  const currentCategory = faqData[activeCategory];

  return (
    <section className="w-full bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-[#1E0A3C]">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-gray-500 mt-3">
          Find answers to common questions about our services
        </p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-4 gap-10">

          {/* LEFT CATEGORIES */}
          <div className="bg-[#FBF6F1] rounded-2xl p-6">
            <h3 className="font-semibold mb-4">Categories</h3>

            <ul className="space-y-3">
              {categoryKeys.map((cat, index) => (
                <li
                  key={index}
                  onClick={() => {
                    setActiveCategory(cat);
                    setActiveIndex(null);
                  }}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer
                  ${
                    activeCategory === cat
                      ? "bg-[#F9C46B]"
                      : "hover:bg-white"
                  }`}
                >
                  <span>{cat}</span>
                  <span className="text-sm bg-white px-2 py-0.5 rounded-full">
                    {faqData[cat].questions.length}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT FAQ */}
          <div className="lg:col-span-3 bg-[#FBF6F1] rounded-2xl p-8">

            {/* CATEGORY HEADING */}
            <div className="flex items-center gap-3 mb-6 text-xl font-semibold">
              {currentCategory.icon}
              {activeCategory}
            </div>

            {/* QUESTIONS */}
            <div className="space-y-4">
              {currentCategory.questions.map((faq, index) => (
                <div key={index} className="bg-white rounded-xl border">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between px-6 py-4 text-left font-medium"
                  >
                    {faq.question}
                    <FiChevronDown
                      className={`transition-transform ${
                        activeIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {activeIndex === index && (
                    <div className="px-6 pb-4 text-gray-600 text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Question;
