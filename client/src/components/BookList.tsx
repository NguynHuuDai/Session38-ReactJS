import BookItem from "./BookItem";
import { useSelector } from "react-redux";

import type { RootState } from "../store/store";
import type { Book } from "./types";
import { brown } from "@mui/material/colors";

interface Props {
  search: string;
  category: string;
  sort: string;
}

const BookList: React.FC<Props> = ({ search, category, sort }) => {
  const books = useSelector((data: RootState) => data.books.books);
  const filteredBooks = books.filter((b: Book) => {
    const keyword = search.toLowerCase().trim();

    const matchSearch =
      b.title.toLowerCase().includes(keyword) ||
      b.author.toLowerCase().includes(keyword);

    const matchCategory = category === "all" ? true : b.category === category;

    return matchSearch && matchCategory;
  });
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sort === "title-asc") return a.title.localeCompare(b.title);
    if (sort === "title-desc") return b.title.localeCompare(a.title);

    if (sort === "author-asc") return a.author.localeCompare(b.author);
    if (sort === "author-desc") return b.author.localeCompare(a.author);

    if (sort === "year-asc") return Number(a.year ?? 0) - Number(b.year ?? 0);
    if (sort === "year-desc") return Number(b.year ?? 0) - Number(a.year ?? 0);
    return 0;
  });

  if (!books || books.length === 0) {
    return <div className="text-center text-gray-500 py-8">No books found</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {sortedBooks.map((b) => (
        <BookItem key={b.id} book={b} />
      ))}
    </div>
  );
};

export default BookList;
