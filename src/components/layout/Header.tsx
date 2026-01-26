import { User } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const navigate = useNavigate();
  return (
    <header className="flex md:hidden sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between w-full px-4 py-3">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="w-10 h-10 rounded-full bg-[#1d4ed8] flex items-center justify-center text-white font-bold text-xl shadow-md transform hover:scale-105 transition-transform">
            B
          </div>
        </div>

        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/profile")}
        >
          <div className="w-8 h-8 rounded-full flex items-center justify-center overflow-hidden bg-gray-100">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name || "User avatar"}
                className="w-full h-full object-cover"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            ) : (
              <User className="text-blue-600 w-5 h-5" />
            )}
          </div>
          <div className="text-sm">
            <div className="font-semibold text-gray-900">
              {user?.name || "User"}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

Header.propTypes = {};

export default Header;
