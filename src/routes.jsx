import { createBrowserRouter } from "react-router";
import Home from "./components/Home.jsx";
import Shop from "./components/Shop.jsx";
import Cart from "./components/Cart.jsx";
import App from "./components/App.jsx";
import Error from './components/Error.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    ErrorBoundary: Error,
    children: [
      {
        path: "/home",
        element: <Home />,
      },
      {
        path: "/shop/:itemId?",
        element: <Shop />,
      }, 
      {
        path: "/cart",
        element: <Cart />
      },
    ],
  }, 
]);

export default router