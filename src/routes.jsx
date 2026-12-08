import App from "./App";
import Store from "./Store";
import ErrorPage from "./components/ErrorPage";
import Cart from "./Cart";
import Homepage from "./Homepage";
const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Homepage /> },
      { path: "store", element: <Store /> },
      { path: "cart", element: <Cart /> },
    ],
  },
];
export default routes;
