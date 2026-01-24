import axios from "axios";
import type { IUser, CreateUserData, UpdateUserData } from "../interface/IUser";
import type { IPost, CreatePostData, UpdatePostData } from "../interface/IPost";

// Tạo axios instance với cấu hình mặc định
const api = axios.create({
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

const USER_URL = import.meta.env.VITE_USER_URL;
const POST_URL = import.meta.env.VITE_POST_URL;

// ============= USER API =============

// Lấy danh sách user
export const getUsers = async (): Promise<IUser[]> => {
  const response = await api.get<IUser[]>(USER_URL);
  return response.data;
};

// Lấy user theo ID
export const getUserById = async (id: string | number): Promise<IUser> => {
  const response = await api.get<IUser>(`${USER_URL}/${id}`);
  return response.data;
};

// Tạo user mới
export const createUser = async (userData: CreateUserData): Promise<IUser> => {
  const response = await api.post<IUser>(USER_URL, userData);
  return response.data;
};

// Cập nhật user
export const updateUser = async (
  id: string | number,
  userData: UpdateUserData,
): Promise<IUser> => {
  const response = await api.put<IUser>(`${USER_URL}/${id}`, userData);
  return response.data;
};

// Xóa user
export const deleteUser = async (id: string | number): Promise<IUser> => {
  const response = await api.delete<IUser>(`${USER_URL}/${id}`);
  return response.data;
};

// ============= POST API =============

// Lấy danh sách post (có thể tìm kiếm và lọc theo userId)
export const getPosts = async (params?: {
  search?: string;
  userId?: string | number;
}): Promise<IPost[]> => {
  const response = await api.get<IPost[]>(POST_URL, { params });
  return response.data;
};

// Lấy post theo ID
export const getPostById = async (id: string | number): Promise<IPost> => {
  const response = await api.get<IPost>(`${POST_URL}/${id}`);
  return response.data;
};

// Tạo post mới
export const createPost = async (postData: CreatePostData): Promise<IPost> => {
  const response = await api.post<IPost>(POST_URL, postData);
  return response.data;
};

// Cập nhật post
export const updatePost = async (
  id: string | number,
  postData: UpdatePostData,
): Promise<IPost> => {
  const response = await api.put<IPost>(`${POST_URL}/${id}`, postData);
  return response.data;
};

// Xóa post
export const deletePost = async (id: string | number): Promise<IPost> => {
  const response = await api.delete<IPost>(`${POST_URL}/${id}`);
  return response.data;
};

export default api;
