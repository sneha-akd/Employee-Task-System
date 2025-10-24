
import { NavLink } from "react-router-dom";


function Navbar() {
  return (

    <>
      <header>
        <div className="flex items-center  border-gray-400 px-6 py-4 mt-0">

          {/* Left side: Search bar */}
          {/** icon here */}
          <div className="space-x-7 w-full">
            <input
              type="text"
              placeholder="Search..."
              className="px-3 me-3 w-full py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Right side: Nav Links */}
          <nav>
            <ul className="flex space-x-6 ms-3">
              <li>
                <NavLink to="/" className="text-gray-700 hover:text-blue-600">Home</NavLink>
              </li>
              <li>
                <NavLink to="/about" className="text-gray-700 hover:text-blue-600">About</NavLink>
              </li>
              <li>
                <NavLink to="/service" className="text-gray-700 hover:text-blue-600">Services</NavLink>
              </li>
              <li>
                <NavLink to="/register" className="text-gray-700 hover:text-blue-600">Register</NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-gray-700 hover:text-blue-600">Contact</NavLink>
              </li>
              <li>
                <NavLink to="/logout" className="text-gray-700 hover:text-red-500">Logout</NavLink>
              </li>
            </ul>
          </nav>

        </div>
      </header>
    </>
  );
}

export default Navbar;
