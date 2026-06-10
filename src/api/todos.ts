import type { Todo } from "../types/todo";
import { api } from "./axios";

export const getAllTodos = async (): Promise<Todo[]> => {
  const { data } = await api.get<Todo[]>("/todos");
  return data;
};

export const getTodoById = async (id: string): Promise<Todo> => {
  const { data } = await api.get<Todo>(`/todos/${id}`);
  return data;
};
