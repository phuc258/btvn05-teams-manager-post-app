import axios, { AxiosError, type AxiosInstance } from "axios";
import type { Post, User } from "../models";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://696dfe0ed7bacd2dd7154bc2.mockapi.io/post-app/v1";

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 404) {
      return Promise.resolve({ ...error.response, data: [] });
    }

    const message =
      (error.response?.data as any)?.message ||
      error.message ||
      "Request failed";

    return Promise.reject(new Error(message));
  }
);

export type ListParams = { search?: string };

export const getUsers = async (params?: ListParams) => {
  const res = await api.get<User[]>("/User", { params });
  return res.data;
};

export const getUserById = async (id: string) => {
  const res = await api.get<User>(`/User/${id}`);
  return res.data;
};

export const createUser = async (payload: Omit<User, "id">) => {
  const res = await api.post<User>("/User", payload);
  return res.data;
};

export const updateUser = async (id: string, payload: Partial<User>) => {
  const res = await api.put<User>(`/User/${id}`, payload);
  return res.data;
};

export const deleteUser = async (id: string) => {
  await api.delete(`/User/${id}`);
};

export const getPosts = async (params?: ListParams & { userId?: string }) => {
  const res = await api.get<Post[]>("/Post", { params });
  return res.data;
};

export const getPostById = async (id: string) => {
  const res = await api.get<Post>(`/Post/${id}`);
  return res.data;
};

export const createPost = async (payload: Omit<Post, "id">) => {
  const res = await api.post<Post>("/Post", payload);
  return res.data;
};

export const updatePost = async (id: string, payload: Partial<Post>) => {
  const res = await api.put<Post>(`/Post/${id}`, payload);
  return res.data;
};

export const deletePost = async (id: string) => {
  await api.delete(`/Post/${id}`);
};
