import { Palette, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";
import showcaseImg from "../assets/logo/abouttrinetra2.png";

function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===== Heading Section ===== */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-red-600">Trinetra Digital India</span>
          </h1>
          <div className="w-24 h-1 bg-red-600 mx-auto"></div>
        </div>

        {/* ===== Image + Story Section ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          {/* Image Section */}
          <div className="flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[24rem] md:h-[24rem] lg:w-[26rem] lg:h-[26rem] rounded-full bg-gradient-to-br from-red-600 to-black flex items-center justify-center shadow-2xl overflow-hidden">
              <img
                src={showcaseImg}
                alt="Design Showcase"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          {/* Text Section */}
          <div>
            <h2 className="text-3xl font-bold mb-6 text-center md:text-left">
              Our Story
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed text-justify">
              <span className="text-red-600 font-semibold">
                Trinetra Digital India
              </span>{" "}
              is a creative studio based in{" "}
              <span className="text-red-600 font-semibold">
                Shujalpur, Madhya Pradesh
              </span>
              , specializing in banner, flex, and digital poster designs. We
              bring creative visions to life through innovative design
              solutions.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4 text-justify">
              Our commitment is to provide exceptional design services that
              exceed expectations and help businesses grow through powerful
              visual communication.
            </p>

            <p className="text-gray-700 leading-relaxed text-justify">
              With a blend of creativity, precision, and modern design
              techniques, we aim to deliver impactful visuals that connect
              emotionally with audiences. Whether it’s for local businesses or
              large-scale events,{" "}
              <span className="text-red-600 font-semibold">
                Trinetra Digital India
              </span>{" "}
              ensures every design leaves a lasting impression.
            </p>
          </div>
        </div>

        {/* ===== Features Section ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-all duration-300">
            <div className="bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Palette size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Creative Excellence</h3>
            <p className="text-gray-600">
              Innovative designs that capture attention and communicate your
              message effectively.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-all duration-300">
            <div className="bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Quality Assurance</h3>
            <p className="text-gray-600">
              Every project is crafted with precision and attention to detail
              for perfect results.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-all duration-300">
            <div className="bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Client Focused</h3>
            <p className="text-gray-600">
              Your satisfaction is our priority. We work closely with you to
              achieve your vision.
            </p>
          </div>
        </div>
      </div>

      {/* ===== NEXT BUTTON (Go to Services) ===== */}
      <section className="text-center py-10 bg-gray-50">
        <Link
          to="/services"
          className="inline-flex items-center bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transform hover:scale-105 transition-all duration-300"
        >
          Go to Services →
        </Link>
      </section>
    </div>
  );
}

export default About;
