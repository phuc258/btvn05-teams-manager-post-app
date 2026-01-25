/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Mail,
  Phone,
  User,
  Calendar,
  Shield,
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react";
import { getUserById } from "../api/api";
import type { IUser } from "../interface/IUser";

const UserDetailPage = () => {
  const { id } = useParams();
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);

    getUserById(id)
      .then((data) => setUser(data))
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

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

        <Link
          to="/users"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm hover:bg-gray-50"
        >
          <ArrowLeft size={16} /> Back
        </Link>
      </div>

      {/* Info Card */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
          <Info icon={<User />} label="User ID" value={user.id} />
          <Info icon={<Mail />} label="Email" value={user.email} />
          <Info
            icon={<Phone />}
            label="Phone Number"
            value={(user as any).phoneNumber || "-"}
          />

          <Info
            icon={<Shield />}
            label="Password"
            value={
              showPassword ? user.password : "••••••••"
            }
            action={
              <button
                onClick={() => setShowPassword((v) => !v)}
                className="ml-2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />

          <Info
            icon={<Calendar />}
            label="Created At"
            value={user.createDate || "-"}
          />
          <Info
            icon={<Calendar />}
            label="Updated At"
            value={user.updateDate || "-"}
          />
        </div>
      </div>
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
