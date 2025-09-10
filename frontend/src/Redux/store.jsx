import { configureStore } from '@reduxjs/toolkit'
// Or from '@reduxjs/toolkit/query/react'
import { setupListeners } from '@reduxjs/toolkit/query'
import { productsApi } from './productsApi'
//import 
import cartReducer from './CartSlice'


export const store = configureStore({
  reducer: {
    // Add the generated reducer as a specific top-level slice
    //carttt ======>we use it useSelector hook in cart.jsx file 
    [productsApi.reducerPath]: productsApi.reducer,
    carttt: cartReducer,

  },
  // Adding the api middleware enables caching, invalidation, polling,
  // and other useful features of `rtk-query`.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
})

// optional, but required for refetchOnFocus/refetchOnReconnect behaviors
// see `setupListeners` docs - takes an optional callback as the 2nd arg for customization
setupListeners(store.dispatch)