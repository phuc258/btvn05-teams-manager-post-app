export interface IUser {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
  gender: "male" | "female" | "other";
  birthday: string;
  phoneNumber: string;
  createDate: number;
  updateDate: number;
}

export type CreateUserData = Omit<IUser, "id" | "createDate" | "updateDate">;
export type UpdateUserData = Partial<CreateUserData>;
