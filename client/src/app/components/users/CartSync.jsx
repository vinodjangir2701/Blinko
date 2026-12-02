"use client";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCartData } from "@/Redux/features/cartSlice";
import { axiosClient } from "@/utils/helper";

const readLocal = () => {
  try {
    return {
      cartItems: JSON.parse(localStorage.getItem("cartItems") || "null")?.cartItems || [],
      wishlistItems: JSON.parse(localStorage.getItem("wishlistItems") || "null")?.wishlistItems || [],
    };
  } catch {
    return { cartItems: [], wishlistItems: [] };
  }
};

export default function CartSync() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.user.user);
  const { cartItems, wishlistItems } = useSelector((s) => s.cart);
  const [loaded, setLoaded] = useState(false);
  const mergedFor = useRef(null);

  // 1. लोड करो
  useEffect(() => {

    setLoaded(false);
    
    (async () => {
      try {
        if (user) {
          if (mergedFor.current === user._id) return;     // dev में दो बार merge न हो
          mergedFor.current = user._id;

          const res = await axiosClient.post("api/cart/merge", readLocal());
          dispatch(setCartData(res.data.data));            // तुम्हारे response shape के हिसाब से
          localStorage.removeItem("cartItems");
          localStorage.removeItem("wishlistItems");
        } else {
          dispatch(setCartData(readLocal()));
        }
        setLoaded(true);                                   // सिर्फ़ सफलता पर
      } catch (e) {
        console.log("cart load error:", e.response?.data || e.message);
      }
    })();
  }, [user?._id]);

  // 2. सेव करो (सिर्फ़ लोड पूरा होने के बाद)
  useEffect(() => {
    if (!loaded) return;

    if (user) {
      const t = setTimeout(() => {
        axiosClient.put("api/cart", { cartItems, wishlistItems }).catch(() => {});
      }, 500);
      return () => clearTimeout(t);
    }

    localStorage.setItem("cartItems", JSON.stringify({ cartItems }));
    localStorage.setItem("wishlistItems", JSON.stringify({ wishlistItems }));
  }, [cartItems, wishlistItems, loaded]);

  return null;
}