export interface IPost {
 id?: string;
  userId?: string;
  title?: string;
  description?: string;
  status?: "published" | "private";
  likes?: number;
  slug?: string;
  imageUrl?: string;
  videoUrl?: string;
  createAt: string;
  updateAt?: string
}

export type CreatePostData = Omit<IPost, "id" | "createDate" | "updateDate">;
export type UpdatePostData = Partial<CreatePostData>;
