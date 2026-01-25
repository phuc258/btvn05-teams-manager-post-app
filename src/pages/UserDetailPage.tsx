import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { getUserById, updateUser } from "../api/api";
import type { User } from "../models";

type UpdateUserForm = {
  name: string;
  email: string;
};

const UserDetailPage = () => {
  const { id } = useParams();
  const [item, setItem] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [updating, setUpdating] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<UpdateUserForm>({
    defaultValues: {
      name: item?.name || "",
      email: item?.email || "",
    },
  });

  useEffect(() => {
    let alive = true;
    if (!id) return;

    setLoading(true);
    setError(null);

    getUserById(id)
      .then((data) => {
        if (!alive) return;
        setItem(data);
        reset({
          name: data.name,
          email: data.email,
        });
      })
      .catch((e: Error) => {
        if (!alive) return;
        setError(e.message);
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [id, reset]);

  const onSubmit = async (data: UpdateUserForm) => {
    if (!id) return;

    setUpdating(true);
    setError(null);

    try {
      const updatedUser = await updateUser(id, {
        name: data.name,
        email: data.email,
      });
      setItem(updatedUser);
      setIsEditing(false);
      // Refresh the page data
      const refreshedData = await getUserById(id);
      setItem(refreshedData);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to update user");
    } finally {
      setUpdating(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    if (item) {
      reset({
        name: item.name,
        email: item.email,
      });
    }
    setError(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">User Detail</h1>
        <div className="flex gap-2">
          {!isEditing && item && (
            <button
              onClick={() => setIsEditing(true)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Edit
            </button>
          )}
          <Link
            to="/users"
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50"
          >
            Back
          </Link>
        </div>
      </div>

      {loading && (
        <div className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700">
          Loading...
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && item && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          {isEditing ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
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
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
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
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <div className="text-sm text-gray-500">Create Date</div>
                  <div className="mt-1 text-gray-700">{item.createDate || "-"}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Update Date</div>
                  <div className="mt-1 text-gray-700">{item.updateDate || "-"}</div>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  type="submit"
                  disabled={updating}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {updating ? "Updating..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={updating}
                  className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="text-sm text-gray-500">Name</div>
                <div className="mt-1 font-semibold text-gray-900">{item.name}</div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Email</div>
                <div className="mt-1 font-semibold text-gray-900">{item.email}</div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Create Date</div>
                <div className="mt-1 text-gray-700">{item.createDate || "-"}</div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Update Date</div>
                <div className="mt-1 text-gray-700">{item.updateDate || "-"}</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UserDetailPage;
