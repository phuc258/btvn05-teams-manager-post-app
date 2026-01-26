import { useEffect, useState, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  Mail,
  Phone,
  User,
  Calendar,
  Shield,
  ArrowLeft,
  Eye,
  EyeOff,
  Edit,
  Save,
  X,
  Trash2,
} from "lucide-react";
import { getUserById, updateUser, deleteUser } from "../api/api";
import type { IUser, UpdateUserData } from "../interface/IUser";
import { toast } from "sonner";

type UpdateUserForm = {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  gender: "male" | "female" | "other";
  birthday: string;
  avatar: string;
};

const UserDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteCountdown, setDeleteCountdown] = useState(3);
  const [deleting, setDeleting] = useState(false);
  const countdownIntervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );

  // Lấy thông tin user đang đăng nhập
  const getCurrentUser = () => {
    const currentUserStr = localStorage.getItem("currentUser");
    if (currentUserStr) {
      try {
        return JSON.parse(currentUserStr);
      } catch {
        return null;
      }
    }
    return null;
  };

  const currentUser = getCurrentUser();
  const isOwnAccount =
    currentUser && user && String(currentUser.id) === String(user.id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateUserForm>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      phoneNumber: "",
      gender: "other",
      birthday: "",
      avatar: "",
    },
  });

  const loadUser = async () => {
    if (!id) return;
    setLoading(true);
    setError(null);

    try {
      const data = await getUserById(id);
      setUser(data);
      reset({
        name: data.name || "",
        email: data.email || "",
        password: data.password || "",
        phoneNumber: data.phoneNumber || "",
        gender: data.gender || "other",
        birthday: data.birthday
          ? new Date(data.birthday).toISOString().split("T")[0]
          : "",
        avatar: data.avatar || "",
      });
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load user");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  const onSubmit = async (data: UpdateUserForm) => {
    if (!id) return;

    setUpdating(true);
    setError(null);

    try {
      const currentTimestamp = Math.floor(Date.now() / 1000); // Unix timestamp hiện tại
      const updateData: UpdateUserData = {
        name: data.name,
        email: data.email,
        password: data.password,
        phoneNumber: data.phoneNumber,
        gender: data.gender,
        birthday: data.birthday,
        avatar: data.avatar,
      };

      // Thêm updateDate khi gửi lên API

      await updateUser(id, {
        ...updateData,
        updateDate: currentTimestamp,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any);
      toast.success("User updated successfully!");
      setIsEditing(false);
      await loadUser();
    } catch (e: unknown) {
      const errorMessage =
        e instanceof Error ? e.message : "Failed to update user";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setUpdating(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    if (user) {
      reset({
        name: user.name || "",
        email: user.email || "",
        password: user.password || "",
        phoneNumber: user.phoneNumber || "",
        gender: user.gender || "other",
        birthday: user.birthday
          ? new Date(user.birthday).toISOString().split("T")[0]
          : "",
        avatar: user.avatar || "",
      });
    }
    setError(null);
  };

  const handleDeleteClick = () => {
    if (!isOwnAccount) {
      toast.error("Bạn chỉ có thể xóa tài khoản của chính mình!");
      return;
    }
    setShowDeleteConfirm(true);
    setDeleteCountdown(3);

    // Clear any existing interval
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }

    // Bắt đầu đếm ngược 3 giây
    countdownIntervalRef.current = setInterval(() => {
      setDeleteCountdown((prev) => {
        if (prev <= 1) {
          if (countdownIntervalRef.current) {
            clearInterval(countdownIntervalRef.current);
            countdownIntervalRef.current = null;
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setDeleteCountdown(3);
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
  };

  const handleConfirmDelete = async () => {
    if (!id || !isOwnAccount) {
      toast.error("Bạn chỉ có thể xóa tài khoản của chính mình!");
      return;
    }

    if (deleteCountdown > 0) {
      toast.warning(`Vui lòng đợi ${deleteCountdown} giây để xác nhận!`);
      return;
    }

    setDeleting(true);
    setError(null);

    try {
      await deleteUser(id);
      toast.success("Tài khoản đã được xóa thành công!");

      // Xóa thông tin đăng nhập
      localStorage.removeItem("currentUser");
      localStorage.setItem("isLoggedIn", "false");

      // Chuyển về trang đăng nhập
      navigate("/login");
    } catch (e: unknown) {
      const errorMessage =
        e instanceof Error ? e.message : "Không thể xóa tài khoản";
      setError(errorMessage);
      toast.error(errorMessage);
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  if (loading)
    return <div className="py-12 text-center text-gray-500">Loading user…</div>;

  if (error)
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
        {error} — <Link to="/users">Back</Link>
      </div>
    );

  if (!user) return null;

  const initials = user.name
    ?.split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="max-w-4xl space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
            {initials || "U"}
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              {user.name}
            </h1>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isEditing && isOwnAccount ? (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
              >
                <Edit size={16} /> Edit
              </button>
              {isOwnAccount && (
                <button
                  onClick={handleDeleteClick}
                  className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
                >
                  <Trash2 size={16} /> Xóa tài khoản
                </button>
              )}
            </>
          ) : null}
          <Link
            to="/users"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm hover:bg-gray-50"
          >
            <ArrowLeft size={16} /> Back
          </Link>
        </div>
      </div>

      {/* Info Card */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
        {isEditing ? (
          <form onSubmit={handleSubmit(onSubmit)} className="p-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* User ID - Read only */}
              {/* <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wide text-gray-400 mb-1">
                  User ID
                </label>
                <div className="font-medium text-gray-900">{user.id}</div>
              </div> */}

              {/* Name */}
              <div>
                <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("name", {
                    required: "Name is required",
                    minLength: {
                      value: 2,
                      message: "Name must be at least 2 characters",
                    },
                  })}
                  type="text"
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 outline-none focus:border-blue-500"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  type="email"
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 outline-none focus:border-blue-500"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                    type={showPassword ? "text" : "password"}
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 pr-10 outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                  Phone Number
                </label>
                <input
                  {...register("phoneNumber")}
                  type="tel"
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 outline-none focus:border-blue-500"
                />
              </div>

              {/* Gender */}
              <div>
                <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                  Gender
                </label>
                <select
                  {...register("gender")}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 outline-none focus:border-blue-500"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Birthday */}
              <div>
                <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                  Birthday
                </label>
                <input
                  {...register("birthday")}
                  type="date"
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 outline-none focus:border-blue-500"
                />
              </div>

              {/* Avatar */}
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                  Avatar URL
                </label>
                <input
                  {...register("avatar")}
                  type="url"
                  placeholder="https://example.com/avatar.jpg"
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 outline-none focus:border-blue-500"
                />
              </div>

              {/* Read-only dates */}
              <div>
                <label className="block text-xs uppercase tracking-wide text-gray-400 mb-1">
                  Created At
                </label>
                <div className="text-gray-700">
                  {user.createDate
                    ? new Date(user.createDate * 1000).toLocaleString()
                    : "-"}
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wide text-gray-400 mb-1">
                  Updated At
                </label>
                <div className="text-gray-700">
                  {user.updateDate
                    ? new Date(user.updateDate * 1000).toLocaleString()
                    : "-"}
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="mt-6 flex gap-2">
              <button
                type="submit"
                disabled={updating}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={16} /> {updating ? "Saving..." : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                disabled={updating}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X size={16} /> Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
            <Info icon={<Mail />} label="Email" value={user.email} />
            <Info
              icon={<Phone />}
              label="Phone Number"
              value={user.phoneNumber || "-"}
            />
            {isOwnAccount && (
              <Info
                icon={<Shield />}
                label="Password"
                value={showPassword ? user.password : "••••••••"}
                action={
                  <button
                    onClick={() => setShowPassword((v) => !v)}
                    className="ml-2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
              />
            )}
            <Info icon={<User />} label="Gender" value={user.gender || "-"} />
            <Info
              icon={<Calendar />}
              label="Birthday"
              value={
                user.birthday
                  ? new Date(user.birthday).toLocaleDateString()
                  : "-"
              }
            />
            <Info
              icon={<Calendar />}
              label="Created At"
              value={
                user.createDate
                  ? new Date(user.createDate * 1000).toLocaleString()
                  : "-"
              }
            />
            <Info
              icon={<Calendar />}
              label="Updated At"
              value={
                user.updateDate
                  ? new Date(user.updateDate * 1000).toLocaleString()
                  : "-"
              }
            />
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-md">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <Trash2 className="text-red-600" size={20} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Xác nhận xóa tài khoản
              </h3>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">
                Bạn có chắc chắn muốn xóa tài khoản của mình không? Hành động
                này không thể hoàn tác.
              </p>
              {deleteCountdown > 0 ? (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-sm text-yellow-800 font-medium">
                    ⚠️ Vui lòng đợi{" "}
                    <span className="font-bold text-lg">{deleteCountdown}</span>{" "}
                    giây để xác nhận...
                  </p>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-sm text-red-800 font-medium">
                    ✓ Bạn có thể xác nhận xóa tài khoản ngay bây giờ
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={handleCancelDelete}
                disabled={deleting}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Hủy
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={deleteCountdown > 0 || deleting}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deleting ? "Đang xóa..." : "Xác nhận xóa"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Info = ({
  icon,
  label,
  value,
  action,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  action?: React.ReactNode;
}) => (
  <div className="flex items-start gap-3">
    <div className="mt-1 text-gray-400">{icon}</div>
    <div className="flex-1">
      <div className="text-xs uppercase tracking-wide text-gray-400">
        {label}
      </div>
      <div className="mt-1 flex items-center font-medium text-gray-900">
        {value}
        {action}
      </div>
    </div>
  </div>
);

export default UserDetailPage;
