import React, { createContext, useContext, useEffect, useState } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import BookSearchSortFilter from "./components/BookSearchSortFilter";
import { Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "./store/store";
import Loading from "./components/Loading";
import { getAllBooks } from "./apis/booksApi";
import type { Book } from "./components/types";

type EditContextType = {
  onEditBook: (book: Book) => void;
};
const EditContext = createContext<EditContextType | null>(null);
export const useEditContext = () => {
  const ctx = useContext(EditContext);
  if (!ctx) throw new Error("useEditContext must be used inside provider");
  return ctx;
};
const App: React.FC = () => {
  const loading = useSelector((data: RootState) => data.books.loading);
  const dispatch = useDispatch<any>();
  const [isShow, setIsShow] = useState(false);
  const [editBook, setEditBook] = useState<Book | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("title_asc");

  useEffect(() => {
    dispatch(getAllBooks());
  }, [dispatch]);
  function tog(key: boolean) {
    if (key === false) setEditBook(null);
    setIsShow(key);
  }
  const handleEditBook = (book: Book) => {
    setEditBook(book);
    setIsShow(true);
  };
  const propSearch = (key: string) => {
    setSearch(key);
  };
  const propCategory = (key: string) => {
    setCategory(key);
  };
  const propSort = (key: string) => {
    setSort(key);
    console.log(sort);
  };

  return (
    <EditContext.Provider value={{ onEditBook: handleEditBook }}>
      <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">📚 Book Library Manager</h1>

        <Button variant="contained" onClick={() => tog(true)}>
          Add Book
        </Button>

        <div className="mt-4">
          <BookSearchSortFilter
            search={propSearch}
            onCategoryChange={propCategory}
            category={category}
            onSortChange={propSort}
            sort={sort}
          />
        </div>

        {loading === true ? (
          <Loading />
        ) : (
          <div className="mt-6">
            <BookList search={search} category={category} sort={sort} />
          </div>
        )}

        <BookForm
          open={isShow}
          onClose={() => {
            tog(false);
          }}
          initial={editBook ?? {}}
        />
      </div>
    </EditContext.Provider>
  );
};

export default App;
