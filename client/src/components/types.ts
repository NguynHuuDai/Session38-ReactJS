export interface Book {
  id?: string;
  title: string;
  author: string;
  year: string;
  category: string;
}

export interface BookState {
  books: Book[];
  loading: boolean;
}
