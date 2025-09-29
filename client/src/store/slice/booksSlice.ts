import { createSlice } from "@reduxjs/toolkit";
import type { Book, BookState } from "../../components/types";
import {
  deleteBook,
  editBooks,
  getAllBooks,
  postBooks,
} from "../../apis/booksApi";

const initialState: BookState = {
  books: [],
  loading: true,
};
const booksSlice = createSlice({
  name: "book",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllBooks.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.books = action.payload ?? [];
      })
      .addCase(getAllBooks.rejected, (state) => {
        state.loading = false;
        console.log("lỗi ko thể lấy về từ sever");
      })
      .addCase(postBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.books.push(action.payload as Book);
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.loading = false;
        state.books = state.books.filter((item) => item.id !== action.meta.arg);
      })
      .addCase(editBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.books = state.books.map((item) =>
          item.id === action.payload?.id ? { ...item, ...action.payload } : item
        );
      });
  },
});

export default booksSlice.reducer;
