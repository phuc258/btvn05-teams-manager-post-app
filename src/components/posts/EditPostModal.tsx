import { X, Image, Video, Globe, Lock } from "lucide-react";
import { useState, useEffect } from "react";
import { updatePost } from "../../api/api";
import type { IPost, UpdatePostData } from "../../interface/IPost";
import { uploadImageToCloudinary } from "../../utils/UploadImg";

interface EditPostModalProps {
  open: boolean;
  onClose: () => void;
  post: IPost | null;
  onPostUpdated?: () => void;
}

const EditPostModal = ({
  open,
  onClose,
  post,
  onPostUpdated,
}: EditPostModalProps) => {
  const [formData, setFormData] = useState<UpdatePostData>({
    title: "",
    description: "",
    imageUrl: "",
    videoUrl: "",
    status: "published",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [videoPreview, setVideoPreview] = useState<string>("");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const currentUserStr = localStorage.getItem("currentUser");
  const currentUser = currentUserStr ? JSON.parse(currentUserStr) : null;

  // Cập nhật form data khi post thay đổi
  useEffect(() => {
    if (post) {
      setFormData({
        title: post.title || "",
        description: post.description || "",
        imageUrl: post.imageUrl || "",
        videoUrl: post.videoUrl || "",
        status: post.status || "published",
      });
      setImagePreview(post.imageUrl || "");
      setVideoPreview(post.videoUrl || "");
      setError("");
    }
  }, [post]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn file ảnh");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Kích thước ảnh không được vượt quá 5MB");
      return;
    }

    setUploadingImage(true);
    setError("");

    try {
      const imageUrl = await uploadImageToCloudinary(file);
      setFormData((prev) => ({
        ...prev,
        imageUrl,
      }));
      setImagePreview(imageUrl);
      setVideoPreview(""); // Clear video if image is uploaded
      setFormData((prev) => ({ ...prev, videoUrl: "" }));
    } catch (err) {
      setError("Upload ảnh thất bại. Vui lòng thử lại.");
      console.error("Upload error:", err);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setError("Vui lòng chọn file video");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setError("Kích thước video không được vượt quá 50MB");
      return;
    }

    setUploadingVideo(true);
    setError("");

    try {
      const videoUrl = await uploadImageToCloudinary(file);
      setFormData((prev) => ({
        ...prev,
        videoUrl,
      }));
      setVideoPreview(videoUrl);
      setImagePreview(""); // Clear image if video is uploaded
      setFormData((prev) => ({ ...prev, imageUrl: "" }));
    } catch (err) {
      setError("Upload video thất bại. Vui lòng thử lại.");
      console.error("Upload error:", err);
    } finally {
      setUploadingVideo(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!post?.id) return;

    setLoading(true);
    setError("");

    try {
      await updatePost(post.id, {
        ...formData,
        updateAt: new Date().toISOString(),
      });

      onPostUpdated?.();
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Không thể cập nhật bài viết",
      );
    } finally {
      setLoading(false);
    }
  };

  if (!open || !post) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      {/* Modal */}
      <div className="w-full max-w-4xl  bg-white rounded-xl text-gray-900 shadow-xl">
        {/* Header */}
        <div className="relative text-center py-4 border-b border-gray-200">
          <h2 className="font-semibold text-lg">Chỉnh sửa bài viết</h2>
          <button
            onClick={onClose}
            title="Đóng"
            className="absolute right-3 top-3 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* User info */}
          <div className="flex items-center gap-3 px-4 pt-4">
            {currentUser?.avatar ? (
              <img
                src={currentUser.avatar}
                alt={currentUser.name || "User"}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gray-400" />
            )}
            <div>
              <p className="font-medium text-gray-900">
                {currentUser?.name || "User"}
              </p>

              {/* Custom Status Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  title="Chọn đối tượng xem"
                  onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                  className="flex items-center gap-1.5 text-xs bg-gray-200 px-2.5 py-1 rounded hover:bg-gray-300 transition-colors"
                >
                  {formData.status === "published" ? (
                    <>
                      <Globe size={12} />
                      <span>Công khai</span>
                    </>
                  ) : (
                    <>
                      <Lock size={12} />
                      <span>Chỉ mình tôi</span>
                    </>
                  )}
                  <svg
                    className="w-3 h-3 ml-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {showStatusDropdown && (
                  <div className="absolute top-full mt-1 left-0 bg-white rounded-lg shadow-lg border border-gray-200 z-20 min-w-48 overflow-hidden">
                    <div className="p-2">
                      <button
                        type="button"
                        title="Công khai"
                        onClick={() => {
                          setFormData({ ...formData, status: "published" });
                          setShowStatusDropdown(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-100 transition-colors ${
                          formData.status === "published" ? "bg-blue-50" : ""
                        }`}
                      >
                        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                          <Globe size={16} className="text-gray-700" />
                        </div>
                        <div className="text-left flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            Công khai
                          </p>
                          <p className="text-xs text-gray-500">
                            Ai cũng có thể xem
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        title="Riêng tư"
                        onClick={() => {
                          setFormData({ ...formData, status: "private" });
                          setShowStatusDropdown(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-100 transition-colors ${
                          formData.status === "private" ? "bg-blue-50" : ""
                        }`}
                      >
                        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                          <Lock size={16} className="text-gray-700" />
                        </div>
                        <div className="text-left flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            Chỉ mình tôi
                          </p>
                          <p className="text-xs text-gray-500">
                            Chỉ bạn có thể xem
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div className="mx-4 mt-3 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Tiêu đề bài viết..."
            required
            className="w-full bg-transparent px-4 py-3 text-base placeholder-gray-400 outline-none border-b border-gray-200"
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder={`${currentUser?.name || "Bạn"} ơi, bạn đang nghĩ gì thế?`}
            className="w-full bg-transparent px-4 py-4 text-lg placeholder-gray-400 resize-none outline-none min-h-35"
          />

          {imagePreview && (
            <div className="px-4 pb-4">
              <div className="relative rounded-lg overflow-hidden border border-gray-200">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-64 object-cover"
                />
                <button
                  type="button"
                  title="Xóa ảnh"
                  onClick={() => {
                    setImagePreview("");
                    setFormData((prev) => ({ ...prev, imageUrl: "" }));
                  }}
                  className="absolute top-2 right-2 w-8 h-8 bg-white/90 text-gray-700 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md"
                >
                  <X size={18} />
                </button>
                {uploadingImage && (
                  <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                    <div className="text-gray-900 text-sm font-medium">
                      Đang tải ảnh...
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Video Preview */}
          {videoPreview && (
            <div className="px-4 pb-4">
              <div className="relative rounded-lg overflow-hidden border border-gray-200">
                <video
                  src={videoPreview}
                  controls
                  className="w-full h-64 object-cover bg-black"
                />
                <button
                  type="button"
                  title="Xóa video"
                  onClick={() => {
                    setVideoPreview("");
                    setFormData((prev) => ({ ...prev, videoUrl: "" }));
                  }}
                  className="absolute top-2 right-2 w-8 h-8 bg-white/90 text-gray-700 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md"
                >
                  <X size={18} />
                </button>
                {uploadingVideo && (
                  <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                    <div className="text-gray-900 text-sm font-medium">
                      Đang tải video...
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="px-4 pb-4">
            <div className="flex items-center justify-between border border-gray-200 rounded-lg px-3 py-2 bg-gray-50">
              <span className="text-sm text-gray-700 font-medium">
                Thêm vào bài viết của bạn
              </span>
              <div className="flex gap-3">
                {/* Image Upload */}
                <input
                  type="file"
                  id="editImageUploadInput"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploadingImage || uploadingVideo || loading}
                  title="Chọn ảnh để tải lên"
                  aria-label="Tải ảnh lên"
                  className="hidden"
                />
                <label
                  htmlFor="editImageUploadInput"
                  className="cursor-pointer"
                  title="Tải ảnh lên"
                >
                  <Image
                    className="text-green-500 hover:text-green-600 transition-colors"
                    size={20}
                  />
                </label>

                {/* Video Upload */}
                <input
                  type="file"
                  id="editVideoUploadInput"
                  accept="video/*"
                  onChange={handleVideoUpload}
                  disabled={uploadingImage || uploadingVideo || loading}
                  title="Chọn video để tải lên"
                  aria-label="Tải video lên"
                  className="hidden"
                />
                <label
                  htmlFor="editVideoUploadInput"
                  className="cursor-pointer"
                  title="Tải video lên"
                >
                  <Video
                    className="text-red-500 hover:text-red-600 transition-colors"
                    size={20}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="px-4 pb-4">
            <button
              type="submit"
              disabled={
                !formData.title?.trim() ||
                loading ||
                uploadingImage ||
                uploadingVideo
              }
              className={`w-full py-2.5 rounded-lg font-semibold transition
                ${
                  formData.title?.trim() &&
                  !loading &&
                  !uploadingImage &&
                  !uploadingVideo
                    ? "bg-blue-500 hover:bg-blue-600 text-white"
                    : "bg-gray-300 cursor-not-allowed text-gray-500"
                }`}
            >
              {loading
                ? "Đang cập nhật..."
                : uploadingImage
                  ? "Đang tải ảnh..."
                  : uploadingVideo
                    ? "Đang tải video..."
                    : "Cập nhật"}
            </button>
          </div>
        </form>
      </div>

      {/* Click outside dropdown to close */}
      {showStatusDropdown && (
        <div
          className="fixed inset-0 z-10"
          onClick={() => setShowStatusDropdown(false)}
        />
      )}
    </div>
  );
};

export default EditPostModal;
