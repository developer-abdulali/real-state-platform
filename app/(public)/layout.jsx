// "use client";
// import Banner from "@/components/Banner";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import GoToTop from "@/components/GoToTop";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect } from "react";
// import { fetchProducts } from "@/lib/features/product/productSlice";
// import { useAuth, useUser } from "@clerk/nextjs";
// import { fetchCart, uploadCart } from "@/lib/features/cart/cartSlice";

// export default function PublicLayout({ children }) {
//   const { user } = useUser();
//   const { getToken } = useAuth();

//   const dispatch = useDispatch();
//   const { cartItems } = useSelector((state) => state.cart);

//   useEffect(() => {
//     dispatch(fetchProducts({}));
//   }, []);

//   useEffect(() => {
//     user && dispatch(fetchCart({ getToken }));
//   }, [user]);

//   useEffect(() => {
//     user && dispatch(uploadCart({ getToken }));
//   }, [user]);

//   return (
//     <>
//       <Banner />
//       <Navbar />
//       {children}
//       <Footer />
//       <GoToTop />
//     </>
//   );
// }

"use client";
import Banner from "@/components/Banner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoToTop from "@/components/GoToTop";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProducts } from "@/lib/features/product/productSlice";
import { useAuth, useUser } from "@clerk/nextjs";
import { fetchCart, uploadCart } from "@/lib/features/cart/cartSlice";
import { fetchAddress } from "@/lib/features/address/addressSlice";
import { fetchUserRatings } from "@/lib/features/rating/ratingSlice";

export default function PublicLayout({ children }) {
  const { user } = useUser();
  const { getToken } = useAuth();

  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);

  // Fetch products on mount
  useEffect(() => {
    dispatch(fetchProducts({}));
  }, []);

  // Load cart from DB after login
  useEffect(() => {
    if (user) {
      dispatch(fetchCart({ getToken }));
      dispatch(fetchAddress({ getToken }));
      dispatch(fetchUserRatings({ getToken }));
    }
  }, [user]);

  // Upload cart whenever it changes
  useEffect(() => {
    if (user) {
      dispatch(uploadCart({ getToken }));
    }
  }, [user, cartItems]);

  return (
    <>
      {/* <Banner /> */}
      <Navbar />
      {children}
      <Footer />
      <GoToTop />
    </>
  );
}
