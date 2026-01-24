export interface IPost {
  id: string;
  userId: string;
  title: string;
  content: string;
  image?: string;
  createDate: number;
  updateDate: number;
}

export type CreatePostData = Omit<IPost, "id" | "createDate" | "updateDate">;
export type UpdatePostData = Partial<CreatePostData>;
