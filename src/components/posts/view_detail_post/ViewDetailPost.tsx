import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPostById, getUserById } from "../../../api/api";
import type { IPost } from "../../../interface/IPost";
import type { IUser } from "../../../interface/IUser";
import { ThumbsUp, ArrowLeft } from "lucide-react";

const ViewDetailPost: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = React.useState<IPost | null>(null);
  const [author, setAuthor] = React.useState<IUser | null>(null);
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
        } else {
          setAuthor(null);
        }
      } catch {
        setPost(null);
        setAuthor(null);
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
        <button
          onClick={() => navigate(-1)}
          className="mb-4 inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft size={16} /> Back
        </button>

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

          <div className="px-4">
            <p className="text-xl text-black-900 font-semibold">
              {post.title}

              <span className="mt-1 mb-2 block text-sm text-gray-700 line-clamp-2 font-normal">
                {post.description}
              </span>
            </p>
          </div>

          <div className="w-full bg-gray-100">
            {post.imageUrl ? (
              <img
                src={post.imageUrl}
                alt={post.title}
                className="h-120 w-full object-cover"
              />
            ) : null}
          </div>

          <div className="px-4 py-4">
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <ThumbsUp className="h-4 w-4 hover:text-gray-600 cursor-pointer" />
              <span className="font-medium text-gray-700">
                {post.likes || 0}
              </span>
            </div>
          </div>
        </div>

        {/* <div className="mt-6">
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
                <div className="px-4">
                  <p className="text-xl text-black-900 font-semibold">
                    {post.title}

                    <span className="mt-1 mb-2 block text-sm text-gray-700 line-clamp-2 font-normal">
                      {post.description}
                    </span>
                  </p>
                </div>
                <div className="h-40 w-full bg-gray-100">
                  {p.imageUrl ? (
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
              </Link>
            ))}
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default ViewDetailPost;
