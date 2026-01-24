import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { getUsers } from "../api/api";
import type { User } from "../models";

type SearchForm = {
  keyword: string;
};

const UsersPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const keywordFromUrl = searchParams.get("search") || "";

  const { register, handleSubmit, reset } = useForm<SearchForm>({
    defaultValues: { keyword: keywordFromUrl },
  });

  const [items, setItems] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const keyword = useMemo(() => keywordFromUrl.trim(), [keywordFromUrl]);
  const isEmpty = !loading && !error && items.length === 0;

  useEffect(() => {
    reset({ keyword: keywordFromUrl });
  }, [keywordFromUrl, reset]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(null);

    getUsers(keyword ? { search: keyword } : undefined)
      .then((data) => {
        if (!alive) return;
        setItems(data);
      })
      .catch((e: Error) => {
        if (!alive) return;
        setError(e.message);
        setItems([]);
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [keyword]);

  const onSubmit = (data: SearchForm) => {
    const kw = data.keyword.trim();
    if (!kw) {
      setSearchParams({});
      return;
    }
    setSearchParams({ search: kw });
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
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <div className="flex-1">
          <input
            {...register("keyword")}
            placeholder="Search by keyword (name/email...)"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 outline-none focus:border-blue-500"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Search
          </button>
          <button
            type="button"
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50"
            onClick={onClear}
          >
            Clear
          </button>
        </div>
      </form>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-5 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {loading ? "Loading..." : `${items.length} user(s)`}
            </div>
            {keyword && (
              <div className="text-sm text-gray-500">
                Filtering by: <span className="font-medium">{keyword}</span>
              </div>
            )}
          </div>
        </div>

        <div className="hidden md:block">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500">
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Updated</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((u) => (
                <tr key={u.id} className="border-t border-gray-100">
                  <td className="px-5 py-3 font-medium text-gray-900">
                    {u.name}
                  </td>
                  <td className="px-5 py-3 text-gray-700">{u.email}</td>
                  <td className="px-5 py-3 text-gray-500">
                    {u.updateDate || "-"}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      to={`/users/${u.id}`}
                      className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}

              {isEmpty && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-10 text-center text-sm text-gray-500"
                  >
                    Empty
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="md:hidden">
          <div className="divide-y divide-gray-100">
            {items.map((u) => (
              <div key={u.id} className="px-5 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-gray-900">{u.name}</div>
                    <div className="text-sm text-gray-600">{u.email}</div>
                    <div className="mt-1 text-xs text-gray-500">
                      Updated: {u.updateDate || "-"}
                    </div>
                  </div>
                  <Link
                    to={`/users/${u.id}`}
                    className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))}

            {isEmpty && (
              <div className="px-5 py-10 text-center text-sm text-gray-500">
                Empty
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
