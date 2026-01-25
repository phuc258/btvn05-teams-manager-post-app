/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { getUsers } from "../api/api";
import type { IUser } from "../interface/IUser";
import { Search, XCircle, Users as UsersIcon, Phone, Mail } from "lucide-react";

type SearchForm = {
  keyword: string;
};

const getInitials = (name?: string) => {
  const n = (name || "").trim();
  if (!n) return "U";
  return n
    .split(" ")
    .filter(Boolean)
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
};

const UsersPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const keywordFromUrl = searchParams.get("search") || "";

  const { register, handleSubmit, reset } = useForm<SearchForm>({
    defaultValues: { keyword: keywordFromUrl },
  });

  const [users, setUsers] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const currentUserId = String(currentUser?.id || "");

  const keyword = useMemo(
    () => keywordFromUrl.trim().toLowerCase(),
    [keywordFromUrl]
  );

  useEffect(() => {
    reset({ keyword: keywordFromUrl });
  }, [keywordFromUrl, reset]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(null);

    getUsers()
      .then((data) => {
        if (!alive) return;
        setUsers(Array.isArray(data) ? data : []);
      })
      .catch((e: Error) => {
        if (!alive) return;
        setError(e.message);
        setUsers([]);
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  const filteredUsers = useMemo(() => {
    if (!keyword) return users;
    return users.filter(
      (u) =>
        u.name?.toLowerCase().includes(keyword) ||
        u.email?.toLowerCase().includes(keyword) ||
        String((u as any).phoneNumber || "")
          .toLowerCase()
          .includes(keyword)
    );
  }, [users, keyword]);

  const isEmpty = !loading && !error && filteredUsers.length === 0;

  const onSubmit = (data: SearchForm) => {
    const kw = data.keyword.trim();
    setSearchParams(kw ? { search: kw } : {});
  };

  const onClear = () => {
    setSearchParams({});
    reset({ keyword: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Users</h1>
          <p className="text-sm text-gray-500">Manage users and view details</p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm">
          <UsersIcon size={16} className="text-gray-400" />
          {loading ? "Loading..." : `${filteredUsers.length} user(s)`}
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              {...register("keyword")}
              placeholder="Search by name, email, phone..."
              className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-10 pr-3 outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Search
            </button>
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50"
            >
              <XCircle size={16} className="text-gray-400" />
              Clear
            </button>
          </div>
        </div>

        {keyword && (
          <div className="mt-3 text-sm text-gray-500">
            Filtering by: <span className="font-medium">{keywordFromUrl}</span>
          </div>
        )}
      </form>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="hidden md:block">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((u) => {
                const initials = getInitials(u.name);
                const canView =
                  currentUserId && String(u.id) === String(currentUserId);

                return (
                  <tr
                    key={u.id}
                    className="border-t border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                          {initials}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">
                            {u.name}
                          </div>
                          <div className="text-xs text-gray-500">ID: {u.id}</div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-gray-700">{u.email}</td>

                    <td className="px-6 py-4 text-gray-700">
                      {(u as any).phoneNumber || "-"}
                    </td>

                    <td className="px-6 py-4 text-right">
                      {canView ? (
                        <Link
                          to={`/users/${u.id}`}
                          className="inline-flex items-center rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          View
                        </Link>
                      ) : (
                        <span className="text-xs text-gray-400">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}

              {isEmpty && (
                <tr>
                  <td colSpan={4} className="px-6 py-14">
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                        <UsersIcon size={20} className="text-gray-400" />
                      </div>
                      <div className="font-semibold text-gray-900">Empty</div>
                      <div className="mt-1 text-sm text-gray-500">
                        No users match your search.
                      </div>
                      <button
                        type="button"
                        onClick={onClear}
                        className="mt-4 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm hover:bg-gray-50"
                      >
                        Clear filter
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="md:hidden">
          <div className="divide-y divide-gray-100">
            {filteredUsers.map((u) => {
              const initials = getInitials(u.name);
              const canView =
                currentUserId && String(u.id) === String(currentUserId);

              return (
                <div key={u.id} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="h-11 w-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                        {initials}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {u.name}
                        </div>

                        <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                          <Mail size={16} className="text-gray-400" />
                          <span className="break-all">{u.email}</span>
                        </div>

                        <div className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                          <Phone size={16} className="text-gray-400" />
                          <span>{(u as any).phoneNumber || "-"}</span>
                        </div>
                      </div>
                    </div>

                    {canView ? (
                      <Link
                        to={`/users/${u.id}`}
                        className="shrink-0 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        View
                      </Link>
                    ) : (
                      <span className="shrink-0 text-xs text-gray-400">—</span>
                    )}
                  </div>
                </div>
              );
            })}

            {isEmpty && (
              <div className="px-6 py-14 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                  <UsersIcon size={20} className="text-gray-400" />
                </div>
                <div className="font-semibold text-gray-900">Empty</div>
                <div className="mt-1 text-sm text-gray-500">
                  No users match your search.
                </div>
                <button
                  type="button"
                  onClick={onClear}
                  className="mt-4 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm hover:bg-gray-50"
                >
                  Clear filter
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
