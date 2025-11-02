import React, { useState } from "react";
import { Link } from "react-router-dom";

import img1 from "../assets/logo/politicalbanner1.jpg";
import img2 from "../assets/logo/politicalbanner2.jpg";
import img3 from "../assets/logo/politicalbanner3.jpg";
import img4 from "../assets/logo/politicalbanner4.jpg";
import img5 from "../assets/logo/politicalbanner5.jpg";
import img6 from "../assets/logo/politicalbanner6.jpg";
import img7 from "../assets/logo/politicalbanner7.jpg";
import img8 from "../assets/logo/politicalbanner8.jpg";
import img9 from "../assets/logo/politicalbanner9.jpg";
import img10 from "../assets/logo/politicalbanner10.jpg";

import img11 from "../assets/logo/banner1.jpg";
import img12 from "../assets/logo/banner2.jpg";
import img13 from "../assets/logo/banner3.jpg";
import img14 from "../assets/logo/banner4.jpg";
import img15 from "../assets/logo/banner5.jpg";
import img16 from "../assets/logo/banner6.jpg";
import img17 from "../assets/logo/banner7.jpg";
import img18 from "../assets/logo/banner8.jpg";
import img19 from "../assets/logo/banner9.jpg";
import img20 from "../assets/logo/banner10.jpg";

const Portfolio = () => {
  const [fullscreenImage, setFullscreenImage] = useState(null);

  // 🖼️ Add all images here
  const allImages = [
    img1, img2, img3, img4, img5, img6, img7, img8, img9, img10,
    img11, img12, img13, img14, img15, img16, img17, img18, img19, img20,
  ];

  return (
    <section className="py-16 bg-gray-50 text-center" id="portfolio">
      <h2 className="text-4xl font-bold mb-8 text-gray-800">
        Our <span className="text-red-600">Portfolio</span>
      </h2>
      <p className="text-gray-600 mb-12">
        Explore our creative design works — banners, flex, posters, and more.
      </p>

      {/* === Image Grid === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {allImages.map((img, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl bg-white cursor-pointer group"
            onClick={() => setFullscreenImage(img)}
          >
            <img
              src={img}
              alt={`Design ${index + 1}`}
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-500">
              <p className="text-white text-lg font-semibold">View Full</p>
            </div>
          </div>
        ))}
      </div>

      {/* === Fullscreen Viewer === */}
      {fullscreenImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setFullscreenImage(null)}
        >
          <img
            src={fullscreenImage}
            alt="Full"
            className="max-w-full max-h-[90vh] rounded-xl shadow-2xl object-contain"
          />
          <button
            className="absolute top-4 right-6 text-white text-4xl font-bold hover:text-red-400 transition"
            onClick={() => setFullscreenImage(null)}
          >
            ×
          </button>
        </div>
      )}

      {/* === Go to Contact Button === */}
      <section className="text-center py-10 bg-gray-50">
        <Link
          to="/contact"
          className="inline-flex items-center bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transform hover:scale-105 transition-all duration-300"
        >
          Go to Contact →
        </Link>
      </section>
    </section>
  );
};

export default Portfolio;
