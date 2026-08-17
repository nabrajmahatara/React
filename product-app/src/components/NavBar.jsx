import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="w-full bg-[#C4D2E1] px-6 py-4 shadow-[0_8px_16px_#a6b3c0,-0_-8px_16px_#e2f1ff] z-50 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="text-[#2C3A47] text-2xl font-black tracking-wide [text-shadow:1px_1px_0px_#e2f1ff,-1px_-1px_0px_#a6b3c0]"
        >
          Nabraj
        </Link>

        <ul className="flex items-center gap-6 list-none bg-[#C4D2E1] px-5 py-2 rounded-2xl shadow-[inset_4px_4px_8px_#a6b3c0,inset_-4px_-4px_8px_#e2f1ff]">
          <li>
            <Link
              to="/"
              className="text-[#4E5F70] font-bold text-sm tracking-wide transition-all hover:text-[#2C3A47]"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/products"
              className="text-[#4E5F70] font-bold text-sm tracking-wide transition-all hover:text-[#2C3A47]"
            >
              Products
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              className="text-[#4E5F70] font-bold text-sm tracking-wide transition-all hover:text-[#2C3A47]"
            >
              Contact
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              className="text-[#4E5F70] font-bold text-sm tracking-wide transition-all hover:text-[#2C3A47]"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="/productform"
              className="text-[#4E5F70] font-bold text-sm tracking-wide transition-all hover:text-[#2C3A47]"
            >
              Add Products
            </Link>
          </li>
          <li>
            <Link
              to="/cart"
              className="text-[#4E5F70] font-bold text-sm tracking-wide transition-all hover:text-[#2C3A47]"
            >
              🛒
            </Link>
          </li>

          {user ? (
            <li className="flex items-center gap-4 ml-2 border-l-2 border-[#a6b3c0]/40 pl-4">
              <span className="text-[#2C3A47] font-bold text-sm">
                Hi, {user.firstName || user.username || user.name}
              </span>

              <button
                onClick={handleLogout}
                className="bg-[#C4D2E1] text-[#2C3A47] px-4 py-1.5 rounded-xl font-extrabold text-xs tracking-wide shadow-[4px_4px_8px_#a6b3c0,-4px_-4px_8px_#e2f1ff] active:shadow-[inset_3px_3px_6px_#a6b3c0,inset_-3px_-3px_6px_#e2f1ff] transition-all duration-100"
              >
                Logout
              </button>
            </li>
          ) : (
            <li className="ml-2 border-l-2 border-[#a6b3c0]/40 pl-4">
              <Link
                to="/login"
                className="inline-block bg-[#C4D2E1] text-[#2C3A47] px-5 py-1.5 rounded-xl font-extrabold text-xs tracking-wide shadow-[4px_4px_8px_#a6b3c0,-4px_-4px_8px_#e2f1ff] active:shadow-[inset_3px_3px_6px_#a6b3c0,inset_-3px_-3px_6px_#e2f1ff] transition-all duration-100"
              >
                Login
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
