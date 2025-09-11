import { createBrowserRouter } from "react-router";
import { Provider } from 'react-redux'
import { store } from './Redux/store'

import { lazy, Suspense } from "react";
// @ts-ignore
import { RouterProvider } from "react-router/dom";
import Cart from "./pages/cart/Cart";
import ProductDetails from "./pages/productDetails/ProductDetails";
const Root = lazy(() => import("./Root"));
const Home = lazy(() => import("./pages/home/Home"));
const ErrorPage = lazy(() => import("./pages/ErrorPage"));

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      Component: Root,
      children: [
        { index: true, Component: Home },
        { path: "cart", Component: Cart },
        { path: "productdetails/:id", Component: ProductDetails },
        { path: "*", Component: ErrorPage },
      ],
    },
  ]);

  return (
    // <Suspense fallback={<div>Loading...</div>}>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
    
    // </Suspense>
  );
}

export default App;
