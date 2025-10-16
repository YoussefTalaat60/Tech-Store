import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/Y.png";
import { FaRegHeart, FaSearch, FaBars } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { IoMdClose } from "react-icons/io";
import { useProduct } from "../../Context/ProductsContext";

const NavBarTop = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { cart, favorites } = useProduct();

  // 🔍 البحث التلقائي أثناء الكتابة
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    navigate(`/search?q=${encodeURIComponent(value)}`);
  };

  return (
    <div className="bg-white shadow sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-4">
        {/* Logo */}
        <Link to="/" className="w-28 md:w-40">
          <img src={logo} alt="Logo" className="w-10 md:w-14" />
        </Link>

        {/* Search Bar Desktop */}
        <form className="hidden md:flex w-full md:w-[300px] lg:w-[500px] items-center bg-[#f3f3f3] border border-[#0090f0] rounded-[30px]">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search for Products"
            className="flex-1 bg-transparent outline-none px-4 py-2 text-sm"
          />
          <button
            type="button"
            className="flex items-center justify-center text-white text-lg h-[45px] w-[60px] bg-[#0090f0] cursor-pointer rounded-tr-[30px] rounded-br-[30px]"
          >
            <FaSearch />
          </button>
        </form>

        {/* Icons */}
        <div className="hidden md:flex items-center gap-5 text-xl">
          <div className="relative cursor-pointer">
            <Link to="/favorite">
              <FaRegHeart />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                {favorites.length}
              </span>
            </Link>
          </div>
          <div className="relative cursor-pointer">
            <Link to="/cart">
              <TiShoppingCart />
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            </Link>
          </div>
        </div>

        {/* Hamburger Mobile */}
        <button
          className="md:hidden text-xl"
          onClick={() => setIsSidebarOpen(true)}
        >
          <FaBars />
        </button>
      </div>

      {/* Sidebar Mobile */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-4 py-4 border-b">
          <h2 className="text-lg font-bold">Menu</h2>
          <button onClick={() => setIsSidebarOpen(false)}>
            <IoMdClose className="text-2xl" />
          </button>
        </div>

        {/* Search inside sidebar */}
        <div className="flex items-center mx-4 my-3 bg-[#f3f3f3] border border-[#0090f0] rounded-full overflow-hidden">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search for Products..."
            className="flex-1 px-4 py-2 text-sm outline-none bg-transparent"
          />
          <FaSearch className="bg-[#0090f0] text-white px-4 py-2 cursor-pointer" />
        </div>

        {/* Links */}
        <nav className="flex flex-col gap-4 p-4 text-base">
          <Link to="/" onClick={() => setIsSidebarOpen(false)}>
            🏠 Home
          </Link>
          <Link to="/products" onClick={() => setIsSidebarOpen(false)}>
            🛍️ Products
          </Link>
          <Link to="/favorite" onClick={() => setIsSidebarOpen(false)}>
            ❤️ Favorites
          </Link>
          <Link to="/cart" onClick={() => setIsSidebarOpen(false)}>
            🛒 Cart
          </Link>
          <Link to="/contact" onClick={() => setIsSidebarOpen(false)}>
            📞 Contact
          </Link>
        </nav>
      </div>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default NavBarTop;
