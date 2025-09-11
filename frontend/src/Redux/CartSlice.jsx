import { createSlice } from "@reduxjs/toolkit";

const localstorageProducts = localStorage.getItem("cartProducts");
const initialState = {
  selectedProducts: JSON.parse(localstorageProducts) || [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    //add products function
    AddToCart: (state, action) => {

      //بجيب المنتج اللي انا بضغطعليه عشان ماينضافش تاني 
      const product = state.selectedProducts.find((item) => {
        return (item.id === action.payload.id);
      });
      // لو المنتج موجود في عربة التسوق ماتضيفوش تاني 
      if (!product) {
        //add products to state
        const productWithQuantity = { ...action.payload, Quantity: 1 };
        state.selectedProducts.push(productWithQuantity);
      
      
        // add to local storage
        localStorage.setItem(
          "cartProducts",
          JSON.stringify(state.selectedProducts)
        );
        
      }
    },

    increaseProduct: (state, action) => {
      const product = state.selectedProducts.find((item) => {
        return item.id == action.payload.id;
      });
      product.Quantity += 1;
    },

    decreaseProduct: (state, action) => {
      const product = state.selectedProducts.find((item) => {
        return item.id == action.payload.id;
      });
      product.Quantity -= 1;
      if (product.Quantity === 0) {
        //delete product
        const newwProducts = state.selectedProducts.filter((item) => {
          return item.id !== action.payload.id;
        });

        //update products in local storage 
        state.selectedProducts = newwProducts;
        localStorage.setItem("cartProducts", JSON.stringify(state.selectedProducts));
      }
    },
    deleteProduct: (state, action) => {
      const newwProducts = state.selectedProducts.filter((item) => {
        return item.id !== action.payload.id;
      });
      state.selectedProducts = newwProducts;
      localStorage.setItem("cartProducts", JSON.stringify(state.selectedProducts));
    },
  },
});

// Action creators are generated for each case reducer function
export const { increaseProduct, decreaseProduct, AddToCart, deleteProduct } =
  cartSlice.actions;

export default cartSlice.reducer;
