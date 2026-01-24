export type User = {
  id: string;
  name: string;
  password: string;
  email: string;
  createDate?: string;
  updateDate?: string;
};

export type Post = {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: string;
  createDate?: string;
  updateDate?: string;
  image?: string;
  urlTag?: string;
  video?: string;
};
