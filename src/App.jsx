import "./styles/App.css";
import { Outlet } from "react-router";
import { useState } from "react";
import { Link } from "react-router";
const App = () => {
  const [cart, setCart] = useState([]);
  return (
    <>
      <Link to="/store">store </Link>
      <Outlet context={[cart, setCart]} />
    </>
  );
};

export default App;
