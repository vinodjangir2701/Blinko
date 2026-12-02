import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    cartItems: [],
    wishlistItems: [],
    Original_Total: 0,
    Final_Total: 0
  },

  reducers: {
    addToCart: (state, action) => {
      const newProduct = action.payload;
      const existingProduct = state.cartItems.find((items) => items._id === newProduct._id);
      if (existingProduct) {
        existingProduct.quantity += 1;
      }
      else {
        state.cartItems.push(newProduct);
      }

      state.Original_Total = state.cartItems.reduce((acc, item) => acc + item.originalPrice * item.quantity, 0);
      state.Final_Total = state.cartItems.reduce((acc, item) => acc + item.finalPrice * item.quantity, 0);
      // localStorage.setItem("cartItems", JSON.stringify({ cartItems: state.cartItems, Original_Total: state.Original_Total, Final_Total: state.Final_Total }));

    },
    // localStorageToCart: (state) => {
    //   const cart = JSON.parse(localStorage.getItem("cartItems") || "null");
    //   if (cart) {
    //     state.cartItems = cart.cartItems;
    //     state.Original_Total = cart.Original_Total;
    //     state.Final_Total = cart.Final_Total;
    //   }
    // },

    wishlistItemMoveToCart: (state, action) => {
      const product = action.payload;
      const existingProduct = state.cartItems.find((item) => item._id === product._id);

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        state.cartItems.push({ ...product, quantity: product.quantity || 1 });
      }

      // 2. Wishlist से हटाओ (हमेशा)
      state.wishlistItems = state.wishlistItems.filter((item) => item._id !== product._id);

      // 3. Totals दोबारा गिनो (हमेशा)
      state.Original_Total = state.cartItems.reduce((acc, item) => acc + item.originalPrice * item.quantity, 0);
      state.Final_Total = state.cartItems.reduce((acc, item) => acc + item.finalPrice * item.quantity, 0);

      // 4. दोनों localStorage में सेव करो (हमेशा)
      // localStorage.setItem("cartItems", JSON.stringify({
      //   cartItems: state.cartItems,
      //   Original_Total: state.Original_Total,
      //   Final_Total: state.Final_Total,
      // }));
      // localStorage.setItem("wishlistItems", JSON.stringify({ wishlistItems: state.wishlistItems }));
    },

    qtyChange: (state, action) => {
      const { id, flag } = action.payload;
      const existingProduct = state.cartItems.find((items) => items._id === id);
      if (existingProduct) {
        if (flag == "inc") {
          existingProduct.quantity = Math.min(existingProduct.quantity + 1, 10);
        } else {
          if (existingProduct.quantity === 1) {
            state.cartItems = state.cartItems.filter(
              (item) => item._id !== id
            );
          } else {
            existingProduct.quantity -= 1;
          }
        }
      }
      state.Original_Total = state.cartItems.reduce((acc, item) => acc + item.originalPrice * item.quantity, 0);
      state.Final_Total = state.cartItems.reduce((acc, item) => acc + item.finalPrice * item.quantity, 0);
      // localStorage.setItem("cartItems", JSON.stringify(state));

    },

    deleteCart: (state) => {
      state.cartItems = [];
      state.Original_Total = 0;
      state.Final_Total = 0;
      // localStorage.setItem("cartItems", JSON.stringify(state));
    },
    deleteFromCart: (state, action) => {
      const { id } = action.payload;

      console.log(id);
      state.cartItems = state.cartItems.filter((item) => item._id !== id);
      state.Original_Total = state.cartItems.reduce((acc, item) => acc + item.originalPrice * item.quantity, 0);
      state.Final_Total = state.cartItems.reduce((acc, item) => acc + item.finalPrice * item.quantity, 0);
      // localStorage.setItem("cartItems", JSON.stringify(state));
    },

    addToWishlist: (state, action) => {
      const newProduct = action.payload;
      const existingProduct = state.wishlistItems.find((items) => items._id === newProduct._id);
      if (existingProduct) {
        state.wishlistItems = state.wishlistItems.filter((item) => item._id !== existingProduct._id);
      }
      else {
        state.wishlistItems.push(newProduct);
      }
      // localStorage.setItem("wishlistItems", JSON.stringify({ wishlistItems: state.wishlistItems }));
    },

    // localStorageToWishlist: (state) => {
    //   const wishlist = JSON.parse(localStorage.getItem("wishlistItems") || "null");

    //   if (wishlist) {
    //     state.wishlistItems = wishlist.wishlistItems;
    //   }
    // },

    deleteWishlist: (state) => {
      state.wishlistItems = [];
      // localStorage.setItem("wishlistItems", JSON.stringify(state));
    },

    deleteFromWishlist: (state, action) => {
      const { id } = action.payload;
      state.wishlistItems = state.wishlistItems.filter((item) => item._id !== id);
      // localStorage.setItem("wishlistItems", JSON.stringify({ wishlistItems: state.wishlistItems }));
    },

    setCartData: (state, action) => {
      state.cartItems = action.payload.cartItems || [];
      state.wishlistItems = action.payload.wishlistItems || [];
      state.Original_Total = state.cartItems.reduce((acc, item) => acc + item.originalPrice * item.quantity, 0);
      state.Final_Total = state.cartItems.reduce((acc, item) => acc + item.finalPrice * item.quantity, 0);
    },


  },
});

export const { setCartData, addToCart, localStorageToCart, qtyChange, deleteCart, deleteFromCart, addToWishlist, localStorageToWishlist, deleteWishlist, deleteFromWishlist, wishlistItemMoveToCart } = cartSlice.actions;
export default cartSlice.reducer;