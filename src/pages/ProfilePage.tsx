import { useState, useEffect, useMemo } from "react";
import { ThumbsUp, MoreVertical, Edit } from "lucide-react";
import { getPosts, getUsers } from "../api/api";
import type { IUser } from "../interface/IUser";
import type { IPost } from "../interface/IPost";
import EditPostModal from "../components/posts/EditPostModal";

const ProfilePage = () => {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [users, setUsers] = useState<IUser[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<IPost | null>(null);
  const [showMenuId, setShowMenuId] = useState<string | null>(null);

  const currentUserId = localStorage.getItem("userId");

  const fetchPosts = async () => {
    if (!currentUserId) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const response = await getPosts({ userId: currentUserId });
      setPosts(response);
    } catch {
      setError("Failed to fetch posts");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response);
    } catch {
      setError("Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchPosts();
    fetchUsers();
  }, [currentUserId]);

  const userMap = useMemo(() => {
    const map = new Map<string, IUser>();
    users.forEach((u) => {
      if (u.id) map.set(u.id, u);
    });
    return map;
  }, [users]);

  const handleEditClick = (post: IPost) => {
    setSelectedPost(post);
    setEditModalOpen(true);
    setShowMenuId(null);
  };

  const handlePostUpdated = () => {
    fetchPosts();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-xl px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Bài viết của tôi</h1>
        </div>

        {isLoading && <div className="text-sm text-gray-500">Đang tải...</div>}

        {error && <div className="text-sm text-red-500">{error}</div>}

        {!isLoading && !error && (
          <div className="flex flex-col gap-6">
            {posts.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                Bạn chưa có bài viết nào
              </div>
            ) : (
              posts
                .sort((a, b) => new Date(b.createAt).getTime() - new Date(a.createAt).getTime())
                .map((post) => {
                  const author = post.userId
                    ? userMap.get(post.userId)
                    : undefined;

                  return (
                    <div
                      key={post.id}
                      className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 relative"
                    >
                      <div className="flex items-center justify-between px-4 py-3">
                        <div className="flex items-center gap-3">
                          {author?.avatar ? (
                            <img
                              src={author.avatar}
                              alt={author.name || "User avatar"}
                              className="h-9 w-9 rounded-full object-cover"
                            />
                          ) : (
                            <div className="h-9 w-9 rounded-full bg-gray-200" />
                          )}
                          <div>
                            <div className="text-sm font-semibold">
                              {author?.name || "User"}
                            </div>
                            <div className="text-xs text-gray-400">
                              {new Date(post.createAt).toLocaleString()}
                            </div>
                          </div>
                        </div>
                        <div className="relative">
                          <button
                            onClick={() => setShowMenuId(showMenuId === post.id ? null : post.id || null)}
                            className="text-gray-400 hover:text-gray-600 cursor-pointer p-1"
                            title="Tùy chọn"
                          >
                            <MoreVertical size={20} />
                          </button>
                          {showMenuId === post.id && (
                            <div className="absolute right-0 top-8 bg-white rounded-lg shadow-lg border border-gray-200 z-10 min-w-[120px]">
                              <button
                                onClick={() => handleEditClick(post)}
                                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                              >
                                <Edit size={16} />
                                <span>Chỉnh sửa</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="w-full overflow-hidden bg-gray-100 max-h-80">
                        {post.imageUrl ? (
                          <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-80 items-center justify-center text-gray-400">
                            No image
                          </div>
                        )}
                      </div>

                      <div className="px-4 py-3">
                        <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
                          <ThumbsUp className="h-4 w-4 hover:text-gray-600 cursor-pointer" />
                          <span className="font-medium text-gray-700">
                            {post.likes || 0}
                          </span>
                          <span>lượt thích</span>
                        </div>
                        <p className="text-sm text-gray-700">
                          <span className="block text-base font-semibold text-gray-900">
                            {post.title}
                          </span>
                          <span className="mt-1 block text-sm text-gray-600 line-clamp-2">
                            {post.description}
                          </span>
                        </p>
                        {post.status && (
                          <div className="mt-2">
                            <span className={`text-xs px-2 py-1 rounded ${
                              post.status === "published" 
                                ? "bg-green-100 text-green-700" 
                                : "bg-gray-100 text-gray-700"
                            }`}>
                              {post.status === "published" ? "Công khai" : "Riêng tư"}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
            )}
          </div>
        )}
      </div>

      <EditPostModal
        open={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setSelectedPost(null);
        }}
        post={selectedPost}
        onPostUpdated={handlePostUpdated}
      />

      {/* Click outside to close menu */}
      {showMenuId && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setShowMenuId(null)}
        />
      )}
    </div>
  );
};

export default ProfilePage;