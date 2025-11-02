import "./Navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="container">
      <nav className="bg-[#252121] text-white">
        <ul className="grid grid-cols-[2fr_1fr] items-center h-16">
          <div className="logo">
            <NavLink to="/">
              <h1 className="text-xl font-bold ml-10">WorldAtlas</h1>
            </NavLink>
          </div>
          <div className=" flex gap-4 items-end">
            <li className="">
              <NavLink to="/">Home</NavLink>
            </li>
            <li className="">
              <NavLink to="/about">About</NavLink>
            </li>
            <li className="">
              <NavLink to="/country">Country</NavLink>
            </li>
            <li className="">
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </div>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
