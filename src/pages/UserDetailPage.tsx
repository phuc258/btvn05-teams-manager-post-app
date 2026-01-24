import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getUserById } from "../api/api";
import type { User } from "../models";

const UserDetailPage = () => {
  const { id } = useParams();
  const [item, setItem] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    if (!id) return;

    setLoading(true);
    setError(null);

    getUserById(id)
      .then((data) => {
        if (!alive) return;
        setItem(data);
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
  }, [id]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">User Detail</h1>
        <Link
          to="/users"
          className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50"
        >
          Back
        </Link>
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
        </div>
      )}
    </div>
  );
};

export default UserDetailPage;
