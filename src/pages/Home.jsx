// import { useEffect, useState } from "react";
// import Banner from "../components/Banner";
// import SlideProducts from "../components/SlideProducts";
// import axios from "axios";

// const Home = () => {
//   const allowedCategories = [
//     "beauty",
//     "fragrances",
//     "furniture",
//     "groceries",
//     "laptops",
//     "motorcycle",
//     "smartphones",
//     "sunglasses",
//     "tops",
//     "vehicle",
//   ];

//   const [productsByCategory, setProductsByCategory] = useState({});
//   const [loading, setLoading] = useState(true);

//   // جلب المنتجات لكل تصنيف
//   useEffect(() => {
//     const fetchProductsForCategories = async () => {
//       const result = {};
//       try {
//         for (const category of allowedCategories) {
//           const res = await axios.get(
//             `https://dummyjson.com/products/category/${category}`
//           );
//           result[category] = res.data.products;
//         }
//         setProductsByCategory(result);
//       } catch (error) {
//         console.error("فشل في جلب المنتجات:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProductsForCategories();
//   }, [allowedCategories]);

//   if (loading) return <div className="text-center p-10">جارٍ التحميل...</div>;

//   return (
//     <div>
//       <Banner />

//       {allowedCategories.map((category, index) => (
//         <SlideProducts
//           key={index}
//           title={category}
//           // products={productsByCategory[category] || []}
//         />
//       ))}
//     </div>
//   );
// };

// export default Home;

// -----------

import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import SlideProducts from "../components/SlideProducts";
import axios from "axios";

const Home = () => {
  const allowedCategories = [
    "beauty",
    "fragrances",
    "furniture",
    "groceries",
    "laptops",
    "motorcycle",
    "smartphones",
    "sunglasses",
    "tops",
    "vehicle",
  ];

  const [productsByCategory, setProductsByCategory] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductsForCategories = async () => {
      try {
        const requests = allowedCategories.map((category) =>
          axios.get(`https://dummyjson.com/products/category/${category}`)
        );

        // ✅ تنفيذ الطلبات كلها في نفس الوقت (أسرع بكثير)
        const responses = await Promise.all(requests);

        const result = {};
        responses.forEach((res, i) => {
          result[allowedCategories[i]] = res.data.products;
        });

        setProductsByCategory(result);
      } catch (error) {
        console.error("❌ فشل في جلب المنتجات:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductsForCategories();
  }, []);

  return (
    <div>
      <Banner />

      {allowedCategories.map((category) => (
        <SlideProducts
          key={category}
          title={category}
          products={productsByCategory[category] || []} // ✅ تم تفعيل السطر
        />
      ))}
    </div>
  );
};

export default Home;
