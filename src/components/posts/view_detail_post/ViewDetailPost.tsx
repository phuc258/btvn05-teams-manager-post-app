import React from "react";
import { Link, useParams } from "react-router-dom";
import { getPostById, getPosts, getUserById } from "../../../api/api";
import type { IPost } from "../../../interface/IPost";
import type { IUser } from "../../../interface/IUser";
import { ThumbsUp } from "lucide-react";

const ViewDetailPost: React.FC = () => {
  const { id } = useParams();
  const [post, setPost] = React.useState<IPost | null>(null);
  const [author, setAuthor] = React.useState<IUser | null>(null);
  const [userPosts, setUserPosts] = React.useState<IPost[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!id) return;

    const fetchPostDetail = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getPostById(id);
        setPost(data);

        if (data?.userId) {
          const u = await getUserById(data.userId);
          setAuthor(u);

          const list = await getPosts({ userId: data.userId });
          setUserPosts(
            list.filter(
              (p) => p.userId === data.userId && p.id !== data.id,
            ),
          );
        } else {
          setAuthor(null);
          setUserPosts([]);
        }
      } catch {
        setPost(null);
        setAuthor(null);
        setUserPosts([]);
        setError("Không thể tải chi tiết bài viết");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPostDetail();
  }, [id]);

  if (isLoading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;
  if (!post) return <div className="p-6">No post</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 py-6">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
          <div className="flex items-center gap-3 px-4 py-3">
            {author?.avatar ? (
              <img
                src={author.avatar}
                alt={author.name || "User avatar"}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-gray-200" />
            )}
            <div className="min-w-0">
              <div className="text-sm font-semibold text-gray-900">
                {author?.name || "User"}
              </div>
              <div className="text-xs text-gray-400">
                {new Date(post.createAt).toLocaleString()}
              </div>
            </div>
          </div>

          <div className="w-full bg-gray-100">
            {post.imageUrl ? (
              <img
                src={post.imageUrl}
                alt={post.title}
                className="h-[480px] w-full object-cover"
              />
            ) : (
              <div className="flex h-[480px] items-center justify-center text-gray-400">
                No image
              </div>
            )}
          </div>

          <div className="px-4 py-4">
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <ThumbsUp className="h-4 w-4 hover:text-gray-600 cursor-pointer" />
              <span className="font-medium text-gray-700">
                {post.likes || 0}
              </span>
              <span>lượt thích</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-900">
              {post.title}
            </h2>
            <p className="mt-2 text-sm text-gray-700 whitespace-pre-line">
              {post.description}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-3 text-sm font-semibold text-gray-900">
            Bài viết khác của {author?.name || "User"}
          </div>
          {userPosts.length === 0 && (
            <div className="text-sm text-gray-500">Không có bài viết khác.</div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {userPosts.map((p) => (
              <Link
                key={p.id}
                to={`/posts/${p.id}/${p.slug}`}
                className="overflow-hidden rounded-xl bg-white ring-1 ring-gray-200"
              >
                <div className="h-40 w-full bg-gray-100">
                  {p.imageUrl ? (
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                      No image
                    </div>
                  )}
                </div>
                <div className="px-3 py-3">
                  <div className="text-sm font-semibold text-gray-900 line-clamp-1">
                    {p.title}
                  </div>
                  <div className="mt-1 text-xs text-gray-500 line-clamp-2">
                    {p.description}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDetailPost;