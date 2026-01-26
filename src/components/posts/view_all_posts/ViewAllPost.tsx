import React from "react";
import { MessageCircle, ThumbsUp } from "lucide-react";
import { getPosts, getUsers } from "../../../api/api";
import type { IUser } from "../../../interface/IUser";
import type { IPost } from "../../../interface/IPost";
import { useNavigate } from "react-router-dom";


function ViewAllPost() {
  const [posts, setPosts] = React.useState<IPost[]>([]);
  const [users, setUsers] = React.useState<IUser[]>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);
  const navigate = useNavigate();
  const fetchPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getPosts();
      setPosts(response);
    } catch {
      setError("Không thể tải bài viết");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response);
    } catch {
      setError("Không thể tải người dùng");
    }
  };

  React.useEffect(() => {
    fetchPosts();
    fetchUsers();
  }, []);

  const userMap = React.useMemo(() => {
    const map = new Map<string, IUser>();
    users.forEach((u) => {
      if (u.id) map.set(u.id, u);
    });
    return map;
  }, [users]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-xl px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Tất cả bài viết</h1>
        </div>

        {isLoading && <div className="text-sm text-gray-500">Đang tải...</div>}

        {error && <div className="text-sm text-red-500">{error}</div>}

        {!isLoading && !error && (
          <div className="flex flex-col gap-6">
            {posts
              .filter((post) => post.status === "published")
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
                    className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => navigate(`/posts/${post.id}/${post.slug}`)}
                  >
                    <div className="flex items-center justify-between px-4 py-3">
                      <div className="flex items-center gap-3"
                        onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/users/${author?.id}`);
                            }}
                      >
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
                          <div className="text-sm font-semibold hover:underline text-gray-900 cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/users/${author?.id}`);
                            }}
                          >
                            {author?.name || "User"}
                          </div>
                          <div className="text-xs text-gray-400">
                            {new Date(post.createAt).toLocaleString()}
                          </div>
                        </div>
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
                        <ThumbsUp className="h-4 w-4 hover:text-gray-600 cursor-pointer" 
                          onClick={(e) => {
                            e.stopPropagation();}
                          }
                        />
                        <span className="font-medium text-gray-700">
                          {post.likes || 0}
                        </span>
                        <MessageCircle className="h-4 w-4 hover:text-gray-600 cursor-pointer" 
                          onClick={(e) => {
                            e.stopPropagation();}
                          }
                        />
                        <span className="font-medium text-gray-700">
                          {0}
                        </span> 
                      </div>
                      <p className="text-xl text-black-900 font-semibold">                       
                          {post.title}
                        
                        <span className="mt-1 block text-sm text-gray-700 line-clamp-2 font-normal">
                          {post.description}
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewAllPost;
