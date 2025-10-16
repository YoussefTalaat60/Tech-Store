import React, { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
  Outlet,
} from "react-router-dom";

// ✅ مكونات ثابتة
import NavBarTop from "./components/navbar/NavBarTop";
// import NavBarBottom from "./components/navbar/NavBarBottom";
import Footer from "./components/Footer";
import Favorites from "./components/Favorites";
import ScrollToTop from "./components/ScrollToTop";
import SearchResults from "./components/navbar/SearchResults";

// ✅ مكونات باستخدام lazy loading
const Home = lazy(() => import("./pages/Home"));
// const About = lazy(() => import("./pages/About"));
const Products = lazy(() => import("./components/Products"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Cart = lazy(() => import("./pages/Cart"));
// const NotFound = lazy(() => import("./pages/NotFound"));

const Layout = () => {
  return (
    <>
      <NavBarTop />
      <ScrollToTop />
      {/* <NavBarBottom /> */}
      <Outlet />
      <Footer />
    </>
  );
};

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="favorite" element={<Favorites />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:id" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        {/* <Route path="*" element={<NotFound />} /> */}
      </Route>
    )
  );

  return (
    <Suspense fallback={<div className="text-center py-10"> loading...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;
