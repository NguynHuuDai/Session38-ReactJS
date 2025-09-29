import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Book } from "../components/types";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export const getAllBooks = createAsyncThunk("book/getAllBooks", async () => {
  try {
    await sleep(2000);
    const res = await axios.get<Book[]>("http://localhost:8079/books");
    return res.data;
  } catch (error) {
    console.log(error);
  }
});

export const postBooks = createAsyncThunk(
  "book/postBooks",
  async (newBook: Book) => {
    try {
      const res = await axios.post<Book>(
        "http://localhost:8079/books",
        newBook
      );
      return res.data;
    } catch (error) {
      console.log(error);
    }
  }
);
export const deleteBook = createAsyncThunk(
  "book/deleteBook",
  async (id: string) => {
    try {
      const res = await axios.delete<Book>(`http://localhost:8079/books/${id}`);
      return res.data;
    } catch (error) {
      console.log(error);
    }
  }
);
export const editBooks = createAsyncThunk(
  "book/editBooks",
  async (newBook: Book) => {
    try {
      const res = await axios.patch<Book>(
        `http://localhost:8079/books/${newBook.id}`,
        newBook
      );
      return res.data;
    } catch (error) {
      console.log(error);
    }
  }
);
