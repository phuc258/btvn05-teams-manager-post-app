import {
  ChevronDown,
  ChevronRight,
  Home,
  LogOut,
  PlusIcon,
  Search,
  Users,
  UserRound,
} from "lucide-react";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SearchModal from "../SearchModal";
import CreatePostModal from "../posts/CreatePostModal";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path?: string;
  children?: MenuItem[];
  //eslint-disable-next-line @typescript-eslint/no-explicit-any
  modal?: any;
}

interface SideBarProps {
  open: boolean;
  onClose: () => void;
}

const SideBar = ({ open, onClose }: SideBarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [createPostModalOpen, setCreatePostModalOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
  console.log(user);

  const MenuItems: MenuItem[] = [
    {
      id: "dashboard",
      label: "Home",
      icon: <Home />,
      path: "/",
    },
    {
      id: "post",
      label: "Đăng bài",
      icon: <PlusIcon fill="currentColor" strokeWidth={1} />,
      modal: "createPost",
    },
    {
      id: "search",
      label: "Tìm kiếm",
      icon: <Search />,
      modal: "search",
    },
    {
      id: "profile",
      label: "Tài khoản",
      icon: <Users />,
      path: "/profile",
    },

    {
      id: "users",
      label: "Users",
      icon: <UserRound />,
      path: "/users",
    },
  ];

  const isActive = (path?: string) => {
    if (!path) return false;

    const [pathOnly, search] = path.split("?");
    const currentPathMatches =
      location.pathname === pathOnly ||
      location.pathname.startsWith(pathOnly + "/");

    if (search && currentPathMatches) {
      return location.search === `?${search}`;
    }

    return currentPathMatches;
  };

  const isParentActive = (children?: MenuItem[]) => {
    if (!children) return false;
    return children.some((child) => isActive(child.path));
  };

  const handleNavigation = (path?: string) => {
    if (path) {
      navigate(path);
      onClose();
    }
  };

  const toggleMenu = (menuId: string) => {
    setExpandedMenus((prev) => {
      if (prev.includes(menuId)) {
        return [];
      }

      return [menuId];
    });
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedMenus.includes(item.id);
    const itemIsActive = isActive(item.path);
    const parentIsActive = isParentActive(item.children);

    return (
      <div key={item.id}>
        <button
          onClick={() => {
            if (hasChildren) {
              toggleMenu(item.id);
            } else if (item.modal) {
              if (item.modal === "search") {
                setSearchModalOpen(true);
              } else if (item.modal === "createPost") {
                setCreatePostModalOpen(true);
              }
            } else {
              handleNavigation(item.path);
            }
          }}
          className={`
            w-full flex items-center justify-between px-4 py-3 text-base font-medium rounded-lg transition-all duration-200
            focus:outline-none focus:ring-0
            ${level > 0 ? "pl-12" : ""}
            ${
              itemIsActive || parentIsActive
                ? "text-[#2B63E1] hover:bg-[#EDF2FF]  hover:shadow-lg hover:-translate-y-0.5 hover:border-[#2B63E1] cursor-pointer"
                : "text-gray-500 hover:bg-gray-50 hover:shadow-lg hover:-translate-y-0.5 hover:border-gray-200 hover:text-gray-600 cursor-pointer"
            }
          `}
        >
          <div className="flex items-center gap-3">
            <span
              className={`
                ${
                  itemIsActive || parentIsActive
                    ? "text-[#2B63E1]"
                    : "text-gray-400"
                }
              `}
            >
              {item.icon}
            </span>
            <span
              className=" ml-3
                          opacity-0
                          -translate-x-2
                          transition-all duration-200
                          group-hover:opacity-100
                          group-hover:translate-x-0"
            >
              {item.label}
            </span>
          </div>
          {hasChildren && (
            <span>
              {isExpanded ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </span>
          )}
        </button>

        {/* Render children */}
        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.children!.map((child) => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`
                group
                fixed md:sticky top-0 left-0 z-50
                h-screen
                transform transition-transform duration-300
                w-64
                ${open ? "translate-x-0" : "-translate-x-full"}
                md:translate-x-0 flex flex-col
            `}
      >
        {/* Header */}
        <div className="p-6 shrink-0 gap-5">
          <div className="flex items-center gap-3">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => (window.location.href = "/")}
            >
              <div className="w-10 h-10 rounded-full bg-[#1d4ed8] flex items-center justify-center text-white font-bold text-xl shadow-md transform hover:scale-105 transition-transform">
                B
              </div>
              <div>
                <h2 className="font-bold text-gray-900">BTVN_05</h2>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-2 flex-1 overflow-y-auto flex-col justify-between">
          <div className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider"></div>
          <nav className="space-y-2">
            {MenuItems.map((item) => renderMenuItem(item))}
          </nav>
          <div className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider"></div>

          {/* <div className="border-t border-gray-100 mt-1 pt-1 ">
          
        </div> */}
        </div>
        <button
          className="flex w-full items-center justify-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-0 cursor-pointer"
          onClick={() => {
            // Xóa thông tin đăng nhập khỏi localStorage
            localStorage.removeItem("currentUser");
            localStorage.setItem("isLoggedIn", "false");
            navigate("/login");
          }}
        >
          <LogOut size={16} /> Đăng xuất
        </button>
        <div className="p-4 border-t border-gray-200 shrink-0 bg-white">
          <div className="text-xs text-gray-500 text-center">
            <p>BTVN_05</p>
            <p className="mt-1">© 2026 React03_Gr3</p>
          </div>
        </div>
      </aside>

      {/* Search Modal */}
      <SearchModal
        open={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
      <CreatePostModal
        open={createPostModalOpen}
        onClose={() => setCreatePostModalOpen(false)}
      />
    </>
  );
};

export default SideBar;
