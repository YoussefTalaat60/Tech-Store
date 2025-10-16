import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import banner1 from "../assets/img/banner_Hero1.jpg";
import banner2 from "../assets/img/banner_Hero2.jpg";
import banner3 from "../assets/img/banner_Hero3.jpg";
import { Link } from "react-router-dom";

// بيانات البانرات
const banners = [
  {
    title1: "INTRODUCING THE NEW",
    title2: "Microsoft Xbox,\n360 Controller",
    image: banner1,
    paragraph: "Widows Xp/10/7/8/ Ps3, Tv Box",
  },
  {
    title1: "INTRODUCING THE NEW",
    title2: "Microsoft Xbox,\n360 Controller",
    image: banner2,
    paragraph: "Widows Xp/10/7/8/ Ps3, Tv Box",
  },
  {
    title1: "INTRODUCING THE NEW",
    title2: "Microsoft Xbox,\n360 Controller",
    image: banner3,
    paragraph: "Widows Xp/10/7/8/ Ps3, Tv Box",
  },
];

const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const currentBanner = banners[currentIndex];

  return (
    <div className="py-[30px]">
      <div className="container mx-auto">
        <div className="bg-[#f4f4f4] overflow-hidden rounded-md px-7">
          <div className=" max-w-7xl  flex flex-col-reverse  md:flex-row items-center justify-between  py-12 md:py-24">
            {/* النص الأيسر */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="text-center md:text-left max-w-xl z-10"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 100, opacity: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-xl  font-medium text-gray-400 my-2 whitespace-pre-line">
                  {currentBanner.title1}
                </h1>
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#0090f0] leading-tight whitespace-pre-line">
                  {currentBanner.title2}
                </h2>
                <p className="text-xl  font-medium text-gray-400 my-5 whitespace-pre-line">
                  {currentBanner.paragraph}
                </p>
                <Link to="/products">
                  <button className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-[30px] font-semibold text-lg shadow-md">
                    Shop Now
                  </button>
                </Link>
              </motion.div>
            </AnimatePresence>

            {/* الصورة اليمنى */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${currentIndex}`}
                className="relative z-10"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -100, opacity: 0 }}
                transition={{ duration: 0.8 }}
              >
                <img
                  src={currentBanner.image}
                  alt="Main Banner"
                  loading={currentIndex === 0 ? "eager" : "lazy"}
                  fetchPriority={currentIndex === 0 ? "high" : "auto"}
                  decoding="async"
                  width="520"
                  height="520"
                  className="w-[320px] md:w-[520px] object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* نقاط البانر */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {banners.map((_, index) => (
              <div
                key={index}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex ? "w-4 bg-blue-700" : "w-2 bg-blue-300"
                } h-2`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
