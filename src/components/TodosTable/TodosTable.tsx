import { useNavigate } from "react-router";
import { EmptyState } from "../EmptyState/EmptyState";
import { StatusBadge } from "../StatusBadge/StatusBadge";
import type { Todo } from "../../types/todo";
import type { User } from "../../types/user";
import css from "./TodosTable.module.css";

interface Props {
  todos: Todo[];
  users: User[];
}

export const TodosTable = ({ todos, users }: Props) => {
  const navigate = useNavigate();

  const getUserName = (userId: number) =>
    users.find((u) => u.id === userId)?.name ?? `User #${userId}`;

  if (todos.length === 0) return <EmptyState />;

  return (
    <table className={css.table}>
      <thead>
        <tr>
          <th>Title</th>
          <th>Status</th>
          <th>User</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {todos.map((todo) => (
          <tr key={todo.id}>
            <td className={css.tableTitle}>{todo.title}</td>
            <td>
              <StatusBadge completed={todo.completed} />
            </td>
            <td>{getUserName(todo.userId)}</td>
            <td>
              <button
                className={css.btn}
                onClick={() => navigate(`/todos/${todo.id}`)}
              >
                Details
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};