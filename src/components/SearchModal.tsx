import React from "react";
import { X } from "lucide-react";
import api from "../api/api";

type Post = {
  id?: string;
  userId?: string;
  title?: string;
};

type User = {
  id?: string;
  name?: string;
};

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = React.useState("");
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [users, setUsers] = React.useState<User[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [validationError, setValidationError] = React.useState<string | null>(null);


  const fetchPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.get<Post[]>("Post");
      setPosts(response);
    } catch {
      setError("Failed to fetch posts");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await api.get<User[]>("User");
      setUsers(response);
    } catch {
      setError("Failed to fetch users");
    }
  };
  React.useEffect(() => {
    if (open) {
      fetchPosts();
      fetchUsers();
    }
  }, [open]);

  const userMap = React.useMemo(() => {
    const map = new Map<string, User>();
    users.forEach((u) => u.id && map.set(u.id, u));
    return map;
  }, [users]);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return posts.filter((p) => {
      const authorName = p.userId ? userMap.get(p.userId)?.name || "" : "";
      return (
        (p.title || "").toLowerCase().includes(q) ||
        authorName.toLowerCase().includes(q)
      );
    });
  }, [query, posts, userMap]);

  const handleChange = (value: string) => {
  const v = value.trimStart();
  setQuery(v);
  if (v.length === 0) setValidationError(null);
  else if (v.length < 3) setValidationError("Nhập ít nhất 3 ký tự");
  else setValidationError(null);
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
          {validationError && (
            <div className="mt-1 text-sm text-red-500">{validationError}</div>
          )}
        </div>

        {isLoading && <div className="px-4 text-sm text-gray-500">Loading...</div>}
        {error && <div className="px-4 text-sm text-red-500">{error}</div>}

        {!isLoading && !error && (
          <>
            <div className="px-4 text-[black] font-semibold">Recent</div>
            <div className="px-4 text-sm text-gray-500">
              {!query && "No recent searches."}
              {query && results.length === 0 && "No results."}
            </div>
            <div className="px-4 mt-2 space-y-3">
              {results.map((p) => {
                const authorName = p.userId ? userMap.get(p.userId)?.name : "User";
                return (
                  <div key={p.id} className="rounded-lg border border-gray-200 p-3">
                    <div className="text-sm font-semibold text-gray-900">
                      {p.title || "Untitled"}
                    </div>
                    <div className="text-xs text-gray-500">{authorName}</div>
                  </div>
                );
              })}
            </div>
            
          </>
        )}
      </div>
    </>
  );
};

export default SearchModal;