import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { StatusFilter } from "../../types/filters";
import type { RootState } from "../../store/store";

interface TodosFilterState {
  search: string;
  status: StatusFilter;
  page: number;
}

const initialState: TodosFilterState = {
  search: "",
  status: "all",
  page: 1,
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.page = 1;
    },
    setStatus(state, action: PayloadAction<StatusFilter>) {
      state.status = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    resetFilters(state) {
      state.search = "";
      state.status = "all";
      state.page = 1;
    },
  },
});

export const { setSearch, setStatus, setPage, resetFilters } =
  todosSlice.actions;
export default todosSlice.reducer;

export const selectSearch = (state: RootState) => state.todos.search;
export const selectStatus = (state: RootState) => state.todos.status;
export const selectPage = (state: RootState) => state.todos.page;
