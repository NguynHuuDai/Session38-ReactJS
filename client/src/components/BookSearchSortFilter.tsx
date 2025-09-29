import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

type Props = {
  category: string;
  sort: string;
  search: (key: string) => void;
  onCategoryChange: (key: string) => void;
  onSortChange: (key: string) => void;
};

const BookSearchSortFilter: React.FC<Props> = ({
  sort,
  category,
  search,
  onCategoryChange,
  onSortChange,
}) => {
  const books = useSelector((data: RootState) => data.books.books);
  const categories = books.map((item) => item.category);

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center">
      <TextField
        label="Search by title or author"
        className="flex-1"
        size="small"
        onChange={(e) => {
          search(e.target.value);
        }}
      />

      <FormControl size="small" className="w-40">
        <InputLabel>Category</InputLabel>
        <Select
          value={category}
          label="Category"
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <MenuItem value="all">All</MenuItem>
          {categories.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" className="w-40">
        <InputLabel>Sort</InputLabel>
        <Select
          value={sort}
          label="Sort"
          onChange={(e) => onSortChange(e.target.value)}
        >
          <MenuItem value="title_asc">Title A → Z</MenuItem>
          <MenuItem value="title_desc">Title Z → A</MenuItem>
          <MenuItem value="year_asc">Year ↑</MenuItem>
          <MenuItem value="year_desc">Year ↓</MenuItem>
        </Select>
      </FormControl>

      <Button variant="outlined" className="ml-auto">
        Clear
      </Button>
    </div>
  );
};

export default BookSearchSortFilter;
