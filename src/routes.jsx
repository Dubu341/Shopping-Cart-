import App from "./App";
import Store from "./Store";
import ErrorPage from "./components/ErrorPage";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [{ path: "store", element: <Store /> }],
  },
];
export default routes;
