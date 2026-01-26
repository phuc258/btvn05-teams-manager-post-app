import { useState, useEffect, useMemo } from "react";
import { ThumbsUp, MoreVertical, Edit, Trash2 } from "lucide-react";
import { getPosts, deletePost, getUserById } from "../api/api";
import type { IUser } from "../interface/IUser";
import type { IPost } from "../interface/IPost";
import EditPostModal from "../components/posts/EditPostModal";
import CreatePostModal from "../components/posts/CreatePostModal";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [currentUser, setCurrentUser] = useState<IUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<IPost | null>(null);
  const [showMenuId, setShowMenuId] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<IPost | null>(null);
  const [createPostModalOpen, setCreatePostModalOpen] = useState(false);
  const user: string | null = localStorage.getItem("currentUser");
  const userId = user ? JSON.parse(user).id : null;
  const navigate = useNavigate();
  // Lấy userId từ currentUser trong localStorage
  // const getCurrentUserId = () => {
  //   const currentUser = localStorage.getItem("currentUser");
  //   if (currentUser) {
  //     try {
  //       const user = JSON.parse(currentUser);
  //       return user.id || null;
  //     } catch {
  //       return null;
  //     }
  //   }
  //   return null;
  // };

  const fetchPosts = async () => {
    if (!userId) {
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const allPosts = await getPosts();
      const userPosts = allPosts.filter((post) => post.userId === userId);

      setPosts(userPosts);
    } catch (err) {
      console.error("Error fetching posts:", err);
      setError("Failed to fetch posts");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsers = async () => {
    if (!userId) return;
    try {
      console.log("Calling getUserById...");
      const response = await getUserById(userId);
      console.log("getUserById response:", response);
      setCurrentUser(response);
    } catch (err) {
      console.error("Error fetching user:", err);
      setError("Failed to fetch user");
    }
  };

  useEffect(() => {
    fetchPosts();
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const userMap = useMemo(() => {
    const map = new Map<string, IUser>();
    if (currentUser?.id) {
      map.set(currentUser.id, currentUser);
    }
    return map;
  }, [currentUser]);

  const handleEditClick = (post: IPost) => {
    setSelectedPost(post);
    setEditModalOpen(true);
    setShowMenuId(null);
  };

  const handleDeleteClick = (post: IPost) => {
    setPostToDelete(post);
    setDeleteModalOpen(true);
    setShowMenuId(null);
  };

  const handleConfirmDelete = async () => {
    if (!postToDelete?.id) return;

    try {
      await deletePost(postToDelete.id);
      setDeleteModalOpen(false);
      setPostToDelete(null);
      fetchPosts();
    } catch (err) {
      console.error("Error deleting post:", err);
      setError("Failed to delete post");
    }
  };

  const handlePostUpdated = () => {
    fetchPosts();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-full max-w-4xl mx-auto flex gap-10 p-6 border-b border-gray-300">
        <div className="relative w-36 h-36">
          {currentUser?.avatar ? (
            <img
              src={currentUser.avatar}
              alt={currentUser.name || "User avatar"}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <div className="w-full h-full rounded-full bg-gray-400 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-12 h-12 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold">
              {currentUser?.name || "User"}
            </h2>
          </div>
          <div className="flex gap-6 text-sm">
            <span>
              <strong>{posts.length}</strong> posts
            </span>
            <span>
              <strong>94</strong> followers
            </span>
            <span>
              <strong>101</strong> following
            </span>
          </div>

          <p className="text-sm text-gray-600">
            {currentUser?.email || "No email"}
          </p>

          <div className="flex gap-4 mt-2">
            <button
              className="px-6 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-sm font-medium transition-colors cursor-pointer"
              onClick={() => navigate(`/users/${userId}`)}
            >
              Chỉnh sửa
            </button>
            {/* <button className="px-6 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-sm font-medium transition-colors cursor-pointer"
              onClick={() => 
                navigate(`/archive/${userId}`)}
            >
              Xem lưu trữ
            </button> */}
          </div>
        </div>
      </div>
      <div className="mb-6 ml-30 mt-10">
        <h1 className="text-2xl font-bold text-gray-900">Bài viết của tôi</h1>
      </div>
      <div className="mx-auto max-w-xl px-4 py-6">
        {isLoading && <div className="text-sm text-gray-500">Đang tải...</div>}

        {error && <div className="text-sm text-red-500">{error}</div>}

        {!isLoading && !error && (
          <div className="flex flex-col gap-6">
            {posts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <svg
                    className="w-12 h-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Chưa có bài viết nào
                </h3>
                <p className="text-sm text-gray-500 mb-6 text-center max-w-sm">
                  Hãy tạo bài viết đầu tiên của bạn để chia sẻ với mọi người
                </p>
                <button
                  onClick={() => setCreatePostModalOpen(true)}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Tạo bài viết
                </button>
              </div>
            ) : (
              posts
                .sort(
                  (a, b) =>
                    new Date(b.createAt).getTime() -
                    new Date(a.createAt).getTime(),
                )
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
                            onClick={() =>
                              setShowMenuId(
                                showMenuId === post.id ? null : post.id || null,
                              )
                            }
                            className="text-gray-400 hover:text-gray-600 cursor-pointer p-1"
                            title="Tùy chọn"
                          >
                            <MoreVertical size={20} />
                          </button>
                          {showMenuId === post.id && (
                            <div className="absolute right-0 top-8 bg-white rounded-lg shadow-lg border border-gray-200 z-10 min-w-30">
                              <button
                                onClick={() => handleEditClick(post)}
                                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                              >
                                <Edit size={16} />
                                <span>Chỉnh sửa</span>
                              </button>
                              <button
                                onClick={() => handleDeleteClick(post)}
                                className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                              >
                                <Trash2 size={16} />
                                <span>Xóa</span>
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
                            <span
                              className={`text-xs px-2 py-1 rounded ${
                                post.status === "published"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {post.status === "published"
                                ? "Công khai"
                                : "Riêng tư"}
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

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Xác nhận xóa
            </h3>
            <p className="text-gray-600 mb-6">
              Bạn có chắc chắn muốn xóa bài viết "
              <strong>{postToDelete?.title}</strong>" không? Hành động này không
              thể hoàn tác.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => {
                  setDeleteModalOpen(false);
                  setPostToDelete(null);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Post Modal */}
      <CreatePostModal
        open={createPostModalOpen}
        onClose={() => setCreatePostModalOpen(false)}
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
