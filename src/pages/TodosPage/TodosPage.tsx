import { useMemo } from "react";
import { useLoaderData, useNavigation } from "react-router";
import type { TodosLoaderData } from "../../routes/router";
import { useAppSelector } from "../../store/store";
import { selectPage, selectSearch, selectStatus } from "../../features/todos/todosSlice";
import { Loader } from "../../components/Loader/Loader";
import { TodosFilters } from "../../components/TodosFilters/TodosFilters";
import { TodosTable } from "../../components/TodosTable/TodosTable";
import { Pagination } from "../../components/Pagination/Pagination";
import { Container } from "../../components/Container/Container";
import css from "./TodosPage.module.css";

const PAGE_SIZE = 10;

export const TodosPage = () => {
  const { todos, users } = useLoaderData() as TodosLoaderData;
  const navigation = useNavigation();

  const search = useAppSelector(selectSearch);
  const status = useAppSelector(selectStatus);
  const page = useAppSelector(selectPage);

  const filtered = useMemo(() => {
    return todos.filter((todo) => {
      const matchesSearch = todo.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus =
        status === 'all' ||
        (status === 'completed' && todo.completed) ||
        (status === 'active' && !todo.completed);
      return matchesSearch && matchesStatus;
    });
  }, [todos, search, status]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  if (navigation.state === 'loading') return <Loader />;

  return (
    <Container>
      <h1 className={css.title}>Todos Dashboard</h1>
      <TodosFilters />
      <p className={css.count}>
        Showing {paginated.length} of {filtered.length} todos
      </p>
      <TodosTable todos={paginated} users={users} />
      <Pagination currentPage={page} totalPages={totalPages} />
    </Container>
  );
};
