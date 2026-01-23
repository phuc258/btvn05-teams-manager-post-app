import {
  Home,
  PlusIcon,
  Search,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  interface MenuItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    path?: string;
    children?: MenuItem[];
    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    modal?: any;
  }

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

  const handleNavigation = (path?: string) => {
    if (path) {
      navigate(path);
    }
  };

  const handleMenuClick = (item: MenuItem) => {
    if (item.modal) {
      if (item.modal === "search") {       
        console.log("Open search modal");
      } else if (item.modal === "createPost") {       
        console.log("Open create post modal");
      }
    } else {
      handleNavigation(item.path);
    }
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg md:hidden">
      <nav className="flex items-center justify-around px-2 py-3 relative">
        {MenuItems.map((item) => {
          const itemIsActive = isActive(item.path);
          if (item.id === "post") {
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item)}
                className="-top-6 w-14 h-14 rounded-xl bg-linear-to-br from-[#2B63E1] to-[#1d4ed8] text-white shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
              >
                <span className="text-white">
                  {item.icon}
                </span>
              </button>
            );
          }
          return (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item)}
              className={`
                flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all duration-200 min-w-15
                ${
                  itemIsActive
                    ? "text-[#2B63E1]"
                    : "text-gray-500 hover:text-gray-700"
                }
              `}
            >
              <span className={itemIsActive ? "scale-110" : ""}>
                {item.icon}
              </span>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </footer>
  );
};

export default Footer;
