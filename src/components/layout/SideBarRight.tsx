import { User } from "lucide-react";
import { useEffect, useState } from "react";
import type { IUser } from "../../interface/IUser";
import { getUsers } from "../../api/api";
import { useNavigate } from "react-router-dom";

const SideBarRight = () => {
  const [users, setUsers] = useState<IUser[]>([]);
  const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getUsers();
        if (response) {
          setUsers(response);
        }
      } catch (error) {
        console.error("Failed to fetch users:", error);
      }
    };
    fetchUsers();
  }, []);

  return (
    <aside className="hidden md:flex md:sticky top-0 right-0 h-screen  w-64 flex-col ">
      <div className="p-6  shrink-0 gap-5 border-b border-gray-300">
        <div className="flex items-center gap-3 ">
          <div
            className="flex items-center gap-2 cursor-pointer "
            onClick={() => navigate("/profile")}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md transform hover:scale-105 transition-transform">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md transform hover:scale-105 transition-transform">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name || "User avatar"}
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                ) : (
                  <User className="text-[blue] w-5 h-5" />
                )}
              </div>
            </div>
            <div>
              <h2 className="font-bold text-gray-900">
                {user?.name || "User"}
              </h2>
              <div className="text-sm text-gray-500">
                {user?.email || "example@gmail.com"}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-2 flex-1 overflow-y-auto flex-col ">
        <div className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Đề Xuất
        </div>
        <div className="border-t border-gray-100 mt-1 pt-1 max-h-96 ">
          {users
            .filter((u) => u.id !== user?.id)
            .map((u) => (
              <div
                key={u.id}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
                onClick={() => navigate(`/profile/${u.id}`)}
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md overflow-hidden">
                  {u.avatar ? (
                    <img
                      src={u.avatar}
                      alt={u.name || "User avatar"}
                      className="w-full h-full object-cover rounded-full"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                  ) : (
                    <User className="text-[blue] w-4 h-4" />
                  )}
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">
                    {u.name || "User"}
                  </h3>
                  <div className="text-xs text-gray-500">
                    {u.email || "example@gmail.com"}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* <div className="p-4 space-y-2 flex-1 overflow-y-auto flex-col justify-between">
        <div className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Hệ thống
        </div>

        <div className="border-t border-gray-100 mt-1 pt-1 ">
          
        </div>
      </div> */}

      {/* <div className="p-4 border-t border-gray-200 shrink-0 bg-white">
        <div className="text-xs text-gray-500 text-center">
          <p>BTVN_05</p>
          <p className="mt-1">© 2025 React03_Gr3</p>
        </div>
      </div> */}
    </aside>
  );
};

export default SideBarRight;
