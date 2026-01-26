import React from "react";
import { X } from "lucide-react";
import type { IUser } from "../interface/IUser";
import type { IPost } from "../interface/IPost";
import { getPosts, getUsers } from "../api/api";
import { Link } from "react-router-dom";
interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = React.useState("");
  const [posts, setPosts] = React.useState<IPost[]>([]);
  const [users, setUsers] = React.useState<IUser[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [validationError, setValidationError] = React.useState<string | null>(
    null,
  );

  const fetchPosts = async (search: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getPosts({ search });
      setPosts(response);
    } catch {
      setPosts([]);
      setError("Không có kết quả tìm kiếm");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response);
    } catch {
      setError("Không có kết quả tìm kiếm");
    }
  };

  React.useEffect(() => {
    if (open) {
      fetchUsers();
    }
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const q = query.trim();
    if (!q) {
      setPosts([]);
      setError(null);
      return;
    }
    if (q.length < 3) return;
    fetchPosts(q);
  }, [open, query]);

  const userMap = React.useMemo(() => {
    const map = new Map<string, IUser>();
    users.forEach((u) => u.id && map.set(u.id, u));
    return map;
  }, [users]);

  const handleChange = (value: string) => {
    const v = value.trimStart();
    setQuery(v);

    if (v.length === 0) setValidationError(null);
    else if (v.length < 3) setValidationError("");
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

        {isLoading && (
          <div className="px-4 text-sm text-gray-500">Loading...</div>
        )}
        {error && <div className="px-4 text-sm text-red-500">{error}</div>}

        {!isLoading && !error && (
          <>
            <div className="px-4 text-[black] font-semibold">Recent</div>
            <div className="px-4 text-sm text-gray-500">
              {!query && "No recent searches."}
              {query && posts.length === 0 && "No results."}
            </div>
            <div className="px-4 mt-2 space-y-3">
              {posts.map((p) => {
                const authorName = p.userId
                  ? userMap.get(p.userId)?.name
                  : "User";
                return (
                   <Link
                    key={p.id}
                    to={`/posts/${p.id}/${p.slug}`}
                    className="block rounded-lg border border-gray-200 p-3 hover:bg-gray-50"
                    onClick={onClose}
                  >
                    <div className="text-sm font-semibold text-gray-900">
                      {p.title || "Untitled"}
                    </div>
                    <div className="text-xs text-gray-500">{authorName}</div>
                  </Link>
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
