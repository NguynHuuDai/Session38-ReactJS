import { configureStore } from "@reduxjs/toolkit";
import books from "./slice/booksSlice";
const store = configureStore({
  reducer: {
    books: books,
  },
});
export default store;
export type RootState = ReturnType<typeof store.getState>;
