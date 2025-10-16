// import React, { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { FaBars, FaUser, FaSignInAlt } from "react-icons/fa";
// import { IoIosArrowDown } from "react-icons/io";

// const Links = [
//   { link: "/", name: "Home" },
//   { link: "/about", name: "About" },
//   { link: "/accessories", name: "Accessories" },
//   { link: "/blog", name: "Blog" },
//   { link: "/contact", name: "Contact" },
// ];

// const NavBarBottom = () => {
//   const [categories, setCategories] = useState([]);
//   const [showCategories, setShowCategories] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     // كل ما يتغير المسار (route) نخفي القائمة
//     setShowCategories(false);
//   }, [location]);

//   useEffect(() => {
//     fetch("https://dummyjson.com/products/categories")
//       .then((res) => res.json())
//       .then((data) => setCategories(data));
//   }, []);
//   // console.log(categories);

//   return (
//     <nav className="bg-blue-600 text-white shadow-md relative z-50">
//       <div className="container mx-auto  flex justify-between items-center">
//         {/* Left - Browse Category */}
//         <div className="relative">
//           <button
//             onClick={() => setShowCategories((prev) => !prev)}
//             className="flex items-center gap-2 px-4 py-2 rounded "
//           >
//             <FaBars />
//             <span className="text-white">Browse Category</span>
//             <IoIosArrowDown />
//           </button>

//           {showCategories && (
//             <div className="absolute left-0 top-full mt-2 w-60 max-h-64 overflow-y-auto bg-white  text-white shadow-lg rounded z-50">
//               {categories.map((cat, idx) => (
//                 <Link
//                   key={idx}
//                   to={cat.slug}
//                   className="block px-4 py-2 hover:bg-gray-100 border-b"
//                   onClick={() => setShowCategories(false)}
//                 >
//                   {cat.name}
//                 </Link>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Center - Navigation Links */}
//         <ul className="hidden md:flex items-center gap-6 font-medium h-full">
//           {Links.map((link, idx) => {
//             const isActive = location.pathname === link.link;
//             return (
//               <li key={idx} className="h-full">
//                 <Link
//                   to={link.link}
//                   className={`flex items-center h-full w-full px-4 py-4 text-white transition-colors duration-200 ${
//                     isActive ? "bg-blue-700" : "hover:bg-blue-700"
//                   }`}
//                 >
//                   {link.name}
//                 </Link>
//               </li>
//             );
//           })}
//         </ul>

//         {/* Right - Icons */}
//         <div className="flex items-center gap-4 text-xl  text-white">
//           <Link to="/login" title="Login " className=" text-white">
//             <FaSignInAlt />
//           </Link>
//           <Link to="/account" title="Account" className=" text-white">
//             <FaUser />
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default NavBarBottom;
