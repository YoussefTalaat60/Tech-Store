import React, { useEffect, useState } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import Products from "./Products";

const SlideProducts = ({ title, onProductSelect }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ حالة التحميل

  useEffect(() => {
    const fetchProductsByCategory = async () => {
      try {
        setLoading(true); // ✅ بدأ التحميل
        const res = await axios.get(
          `https://dummyjson.com/products/category/${title}`
        );
        setProducts(res.data.products || []);
        setLoading(false); // ✅ انتهى التحميل
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setLoading(false);
      }
    };

    fetchProductsByCategory();
  }, [title]);

  // ✅ Skeleton component
  const SkeletonCard = () => (
    <div className="animate-pulse bg-white p-4 rounded-lg shadow-md">
      <div className="h-40 bg-gray-300 rounded mb-4" />
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2" />
      <div className="h-4 bg-gray-300 rounded w-1/2" />
    </div>
  );

  return (
    <div className="relative py-10 bg-gray-100">
      <div className="container mx-auto">
        {/* Category title */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 capitalize">
            {title}
          </h2>
          <p className="border-b-2 border-blue-600 w-fit my-3">
            Lorem ipsum dolor sit amet.
          </p>
        </div>

        {loading ? (
          // ✅ عرض 4 كروت Skeleton أثناء التحميل
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : (
          // ✅ عرض المنتجات بعد التحميل
          <Swiper
            slidesPerView={3}
            spaceBetween={10}
            loop={products.length > 3}
            pagination={{ clickable: true }}
            navigation={true}
            autoplay={{ delay: 2500 }}
            modules={[Pagination, Navigation, Autoplay]}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <div onClick={() => onProductSelect?.(product)}>
                  <Products product={product} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </div>
  );
};

export default SlideProducts;
