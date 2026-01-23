import { X } from "lucide-react";

interface CreatePostModalProps {
  open: boolean;
  onClose: () => void;
}

const CreatePostModal = ({ open, onClose }: CreatePostModalProps) => {
  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />

      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md">
        <div className="bg-white rounded-xl shadow-xl p-6">
          <div className="flex items-center justify-end px-4 py-4">
            <button
              title="Close"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>
          <h2 className="text-2xl font-semibold mb-4">Create New Post</h2>
          Ông nào làm phần này thì dựa trên modal này làm nhé. Tham khảo cái
          đăng của fb hay insta á
        </div>
      </div>
    </>
  );
};


export default CreatePostModal;
