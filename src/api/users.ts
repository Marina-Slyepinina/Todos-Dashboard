import type { User } from "../types/user";
import { api } from "./axios";

export const getUsers = async (): Promise<User[]> => {
  const { data } = await api.get<User[]>("/users");
  return data;
};
