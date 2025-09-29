import { Card, CardContent, IconButton, Typography } from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";

import type { Book } from "./types";
import React from "react";
import { useDispatch } from "react-redux";
import { deleteBook } from "../apis/booksApi";
import { useEditContext } from "../App";

interface Props {
  book: Book;
}

const BookItem: React.FC<Props> = ({ book }) => {
  const dispatch = useDispatch<any>();
  const { onEditBook } = useEditContext();

  const onDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa sách này không?"))
      dispatch(deleteBook(id));
  };
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="flex justify-between items-center">
        <div>
          <Typography variant="h6">{book.title}</Typography>
          <Typography variant="body2" className="text-gray-600">
            {book.author} • {book.year} • {book.category}
          </Typography>
        </div>
        <div className="flex gap-2">
          <IconButton size="small" onClick={() => onEditBook(book)}>
            <Edit fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => book.id && onDelete(book.id)}>
            <Delete fontSize="small" />
          </IconButton>
        </div>
      </CardContent>
    </Card>
  );
};

export default BookItem;
