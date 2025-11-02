import React from "react";
import CountryData from "../components/Ui/CountryData";

const Home = () => {
  return (
    <div>
      <div className="w-full h-[90vh] bg-black flex flex-col md:flex-row items-center justify-between px-8 md:px-20">
        {/* Left Section */}
        <div className="text-center md:text-left max-w-xl">
          <h1 className="text-white font-bold text-4xl md:text-5xl leading-tight mb-6">
            Explore the World, One <br /> Country at a Time.
          </h1>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            Discover the history, culture, and beauty of every nation. Sort,
            search, and filter through countries to find the details you need.
          </p>
          <button className="flex items-center justify-center md:justify-start gap-2 bg-transparent border border-gray-400 hover:bg-white hover:text-black text-white font-semibold px-6 py-3 rounded-full transition">
            Start Exploring
            <span className="text-xl">→</span>
          </button>
        </div>

        {/* Right Section (Globe Image) */}
        <div className="mt-10 md:mt-0">
          <img
            src="/images/word1.jpg" // You can replace with your own
            alt="World Landmarks"
            className=" md:w-[600px] object-contain mb-10 w-[400px]"
          />
        </div>
      </div>
      <CountryData />
    </div>
  );
};

export default Home;
