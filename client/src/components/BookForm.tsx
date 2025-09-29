import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import type { Book } from "./types";
import { useDispatch } from "react-redux";
import { editBooks, postBooks } from "../apis/booksApi";

interface Props {
  open: boolean;
  onClose: (key: boolean) => void;
  initial: Partial<Book>;
}

const BookForm: React.FC<Props> = ({ open, onClose, initial }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [category, setCategory] = useState("");
  const [errors, setErrors] = useState({
    title: "",
    author: "",
    year: "",
    category: "",
  });
  const dispatch = useDispatch<any>();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;
    const newErrors = { title: "", author: "", year: "", category: "" };

    if (!title.trim()) {
      newErrors.title = "Title Không được để trống";
      valid = false;
    }
    if (!author.trim()) {
      newErrors.author = "Author Không được để trống";
      valid = false;
    }
    if (!String(year).trim()) {
      newErrors.year = "Year Không được để trống";
      valid = false;
    }
    if (!category.trim()) {
      newErrors.category = "Category Không được để trống";
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      const newBook = {
        id: initial.id,
        title,
        author,
        year,
        category,
      };
      if (!initial.id) {
        dispatch(postBooks(newBook));
      } else {
        dispatch(editBooks(newBook));
      }
      setTitle("");
      setAuthor("");
      setYear("");
      setCategory("");
      onClose(true);
    }
  };
  useEffect(() => {
    setTitle(initial.title ?? "");
    setAuthor(initial.author ?? "");
    setYear(initial.year ?? "");
    setCategory(initial.category ?? "");
  }, [initial, open]);
  return (
    <Dialog open={open} onClose={() => onClose(false)} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{initial.id ? "Edit Book" : "Add Book"}</DialogTitle>
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2">
          <TextField
            label="Title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setErrors((prev) => ({
                ...prev,
                title: "",
              }));
            }}
            error={!!errors.title}
            helperText={errors.title}
            fullWidth
          />
          <TextField
            label="Author"
            value={author}
            onChange={(e) => {
              setAuthor(e.target.value);
              setErrors((prev) => ({
                ...prev,
                author: "",
              }));
            }}
            error={!!errors.author}
            helperText={errors.author}
            fullWidth
          />
          <TextField
            label="Year"
            type="number"
            value={year}
            onChange={(e) => {
              setYear(e.target.value);
              setErrors((prev) => ({
                ...prev,
                year: "",
              }));
            }}
            error={!!errors.year}
            helperText={errors.year}
            fullWidth
          />
          <TextField
            label="Category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setErrors((prev) => ({
                ...prev,
                category: "",
              }));
            }}
            error={!!errors.category}
            helperText={errors.category}
            fullWidth
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => onClose(false)}>Cancel</Button>
          <Button type="submit" variant="contained">
            {initial.id ? "Save" : "Add"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default BookForm;
