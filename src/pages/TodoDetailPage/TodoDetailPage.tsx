import { useLoaderData, useNavigate } from "react-router";
import type { TodoDetailLoaderData } from "../../routes/router";
import { StatusBadge } from "../../components/StatusBadge/StatusBadge";
import { Container } from "../../components/Container/Container";
import css from "./TodoDetailPage.module.css";

export const TodoDetailPage = () => {
  const { todo, users } = useLoaderData() as TodoDetailLoaderData;
  const navigate = useNavigate();

  const user = users.find((u) => u.id === todo.userId);

  return (
    <Container>
      <button className={css.btn} onClick={() => navigate(-1)}>
        ← Back
      </button>

      <article className={css.detailCard}>
        <h1 className={css.detailCardTitle}>{todo.title}</h1>

        <div className={css.detailCardRow}>
          <span className={css.detailCardLabel}>Status</span>
          <StatusBadge completed={todo.completed} />
        </div>

        <div className={css.detailCardRow}>
          <span className={css.detailCardLabel}>User ID</span>
          <span>#{todo.userId}</span>
        </div>

        {user && (
          <div className={css.detailCardRow}>
            <span className={css.detailCardLabel}>Name</span>
            <span>{user.name}</span>
          </div>
        )}
      </article>
    </Container>
  );
};