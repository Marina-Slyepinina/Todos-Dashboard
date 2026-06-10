import { useAppDispatch } from "../../store/store";
import { setPage } from "../../features/todos/todosSlice";
import css from "./Pagination.module.css";

interface Props {
  currentPage: number;
  totalPages: number;
}

export const Pagination = ({ currentPage, totalPages }: Props) => {
  const dispatch = useAppDispatch();

  if (totalPages <= 1) return null;

  return (
    <div className={css.pagination}>
      <button
        className={css.btn}
        disabled={currentPage === 1}
        onClick={() => dispatch(setPage(currentPage - 1))}
      >
        ← Prev
      </button>
      <span className={css.paginationInfo}>
        {currentPage} / {totalPages}
      </span>
      <button
        className={css.btn}
        disabled={currentPage === totalPages}
        onClick={() => dispatch(setPage(currentPage + 1))}
      >
        Next →
      </button>
    </div>
  );
};