import { createBrowserRouter, redirect } from "react-router";
import type { Todo } from "../types/todo";
import type { User } from "../types/user";
import { TodosPage } from "../pages/TodosPage/TodosPage";
import { TodoDetailPage } from "../pages/TodoDetailPage/TodoDetailPage";
import { getAllTodos, getTodoById } from "../api/todos";
import { getUsers } from "../api/users";
import { ErrorPage } from "../components/ErrorPage/ErrorPage";

export interface TodosLoaderData {
  todos: Todo[];
  users: User[];
}

export interface TodoDetailLoaderData {
  todo: Todo;
  users: User[];
}

export const router = createBrowserRouter([
  {
    path: '/',
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: () => redirect('/todos'),
      },
      {
        path: 'todos',
        element: <TodosPage />,
        loader: async (): Promise<TodosLoaderData> => {
          const [todos, users] = await Promise.all([getAllTodos(), getUsers()]);
          return { todos, users };
        },
      },
      {
        path: 'todos/:id',
        element: <TodoDetailPage />,
        loader: async ({ params }): Promise<TodoDetailLoaderData> => {
          const [todo, users] = await Promise.all([
            getTodoById(params.id!),
            getUsers(),
          ]);
          return { todo, users };
        },
      },
    ],
  },
]);