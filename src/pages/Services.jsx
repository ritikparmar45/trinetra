import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function Services() {
  const plans = [
    {
      name: "Trial",
      price: "₹149",
      duration: "5 Days",
      features: [
        "Free 1 Custom Footer Frame",
        "5 Posts (Max 1 Post Per Day)",
        "Ad Free",
      ],
      link: "https://wa.me/918815682380",
      color: "from-gray-900 to-gray-700",
    },
    {
      name: "Silver",
      price: "₹599",
      duration: "31 Days",
      features: [
        "Free 1 Custom Footer Frame",
        "35 Posts (Max 2 Posts Per Day)",
        "Ad Free",
      ],
      link: "https://wa.me/918815682380",
      color: "from-yellow-600 to-yellow-400",
    },
    {
      name: "Gold",
      price: "₹2499",
      duration: "186 Days",
      features: [
        "Free 1 Custom Footer Frame",
        "45 Posts (Max 2 Posts Per Day)",
        "Ad Free",
      ],
      link: "https://wa.me/918815682380",
      color: "from-amber-700 to-yellow-500",
    },
    {
      name: "Diamond",
      price: "₹3999",
      duration: "365 Days",
      features: [
        "Free 1 Custom Footer Frame",
        "60 Posts (Unlimited)",
        "Ad Free",
      ],
      link: "https://wa.me/918815682380",
      color: "from-blue-800 to-cyan-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===== Header ===== */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-red-600">Plans</span>
          </h1>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that fits your needs — from short trials to
            full-year premium packages.
          </p>
        </div>

        {/* ===== Pricing Boxes ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${plan.color} text-white p-8 rounded-2xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl`}
            >
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-4xl font-extrabold mb-2">{plan.price}</p>
              <p className="text-sm font-light mb-4">{plan.duration}</p>
              <ul className="space-y-2 mb-6 text-left">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <FaCheckCircle className="text-green-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={plan.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-black font-bold py-2 px-6 rounded-full transition hover:bg-gray-200"
              >
                Choose Plan
              </a>
            </div>
          ))}
        </div>

        {/* ===== CTA Section ===== */}
        <div className="bg-gradient-to-r from-black to-red-900 text-white rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Let’s bring your creative vision to life with our professional
            design services.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transform hover:scale-105 transition-all duration-300"
          >
            Get Started
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>

        {/* ===== Stats Section ===== */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-4xl font-bold text-red-600 mb-2">100+</div>
            <p className="text-gray-600">Projects Completed</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-4xl font-bold text-red-600 mb-2">50+</div>
            <p className="text-gray-600">Happy Clients</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-4xl font-bold text-red-600 mb-2">5+</div>
            <p className="text-gray-600">Years Experience</p>
          </div>
        </div>
      </div>

      {/* ===== NEXT BUTTON (Go to Portfolio) ===== */}
      <section className="text-center py-10 bg-gray-50">
        <Link
          to="/portfolio"
          className="inline-flex items-center bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transform hover:scale-105 transition-all duration-300"
        >
          Go to Portfolio →
        </Link>
      </section>
    </div>
  );
}

export default Services;
