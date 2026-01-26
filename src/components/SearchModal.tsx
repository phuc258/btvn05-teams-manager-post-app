import React from "react";
import { X } from "lucide-react";
import type { IUser } from "../interface/IUser";
import { getUsers } from "../api/api";
import { Link } from "react-router-dom";
interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = React.useState("");
  const [users, setUsers] = React.useState<IUser[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open) return;
    if (query.trim().length < 3) {
      setUsers([]);
      setError(null);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    getUsers()
      .then((response) => {
        const kw = query.trim().toLowerCase();
        setUsers(
          response.filter(
            (u) =>
              u.name?.toLowerCase().includes(kw) ||
              u.email?.toLowerCase().includes(kw) ||
              u.phoneNumber?.toLowerCase().includes(kw),
          ),
        );
      })
      .catch(() => setError("Không có kết quả tìm kiếm"))
      .finally(() => setIsLoading(false));
  }, [open, query]);

  React.useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const handleChange = (value: string) => {
    setQuery(value.trimStart());
  };

  return (
    <>
      <div
        className={`
          fixed inset-0 bg-black/40 z-40
          transition-opacity duration-300
          ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        onClick={onClose}
      />

      <div
        className={`
          fixed top-0 left-0 z-50
          h-screen w-95
          bg-white
          shadow-xl
          transform transition-transform duration-300 ease-out
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex items-center justify-end px-4 py-4 mt-2">
          <button
            title="Close"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex items-center justify-between px-4 py-4">
          <h2 className="text-3xl font-semibold">Search</h2>
        </div>

        <div className="p-4">
          <input
            type="text"
            placeholder="Search"
            autoFocus
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            className="w-full px-4 py-2 bg-gray-100 rounded-lg focus:outline-none"
          />
          {query && query.length < 3 && (
            <div className="mt-1 text-sm text-red-500">
              {/* Thêm title hoặc thông báo ở đây */}
            </div>
          )}
        </div>

        {isLoading && (
          <div className="px-4 text-sm text-gray-500">Loading...</div>
        )}
        {error && <div className="px-4 text-sm text-red-500">{error}</div>}

        {!isLoading && !error && query.length >= 3 && (
          <div className="px-4 mt-2 space-y-3">
            {users.length === 0 && (
              <div className="text-sm text-gray-500">No results.</div>
            )}
            {users.map((u) => (
              <Link

              // Sửa lại navigate ở đây
                key={u.id}
                to={`/users/${u.id}`}

                
                className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 hover:bg-gray-50"
                onClick={() => {
                  setQuery("");
                  onClose();
                }}
              >
                <img
                  src={
                    u.avatar ||
                    "https://ui-avatars.com/api/?name=" +
                      encodeURIComponent(u.name || "User")
                  }
                  alt={u.name || "User"}
                  className="w-10 h-10 rounded-full object-cover border"
                />
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    {u.name || "User"}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default SearchModal;
