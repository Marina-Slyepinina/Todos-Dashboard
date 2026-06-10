import { useAppDispatch, useAppSelector } from "../../store/store";
import { resetFilters, selectSearch, selectStatus, setSearch, setStatus } from "../../features/todos/todosSlice";
import type { StatusFilter } from "../../types/filters";
import clsx from "clsx";
import css from "./TodosFilters.module.css";


export const TodosFilters = () => {
  const dispatch = useAppDispatch();
  const search = useAppSelector(selectSearch);
  const status = useAppSelector(selectStatus);

  return (
    <div className={css.filters}>
      <input
        className={css.filtersSearch}
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />
      <select
        className={css.filtersStatus}
        value={status}
        onChange={(e) => dispatch(setStatus(e.target.value as StatusFilter))}
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="active">Active</option>
      </select>
      <button className={clsx(css.btn, css.btnGhost)} onClick={() => dispatch(resetFilters())}>
        Reset filters
      </button>
    </div>
  );
};