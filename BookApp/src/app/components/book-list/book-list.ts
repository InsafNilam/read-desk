import { Component, OnInit } from '@angular/core';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book';
import { CommonModule } from '@angular/common';
import { BookForm } from '../book-form/book-form';

@Component({
  selector: 'app-book-list',
  imports: [CommonModule, BookForm],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit {
  books: Book[] = [];
  selectedBook: Book | null = null;
  isClosing = false; // drives the slide-close CSS animation

  constructor(private service: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks() {
    this.service.getBooks().subscribe((data) => {
      this.books = data;
    });
  }

  editBook(book: Book) {
    // If clicking Edit on a different row while one is already open,
    // close the old panel first then open the new one
    if (this.selectedBook && this.selectedBook.id !== book.id) {
      this.closePanel(() => {
        this.selectedBook = { ...book };
      });
    } else {
      this.selectedBook = { ...book };
    }
  }

  cancelEdit() {
    this.closePanel();
  }

  saveBook(updatedBook: Book) {
    this.service.updateBook(updatedBook).subscribe(() => {
      this.closePanel(() => this.loadBooks());
    });
  }

  deleteBook(id: number) {
    // If deleting the row that is currently being edited, close first
    if (this.selectedBook?.id === id) {
      this.closePanel(() => this._delete(id));
    } else {
      this._delete(id);
    }
  }

  private _delete(id: number) {
    this.service.deleteBook(id).subscribe(() => this.loadBooks());
  }

  /** Plays the close animation, then runs an optional callback */
  private closePanel(after?: () => void) {
    this.isClosing = true;
    setTimeout(() => {
      this.selectedBook = null;
      this.isClosing = false;
      after?.();
    }, 240); // must match the slideClose animation duration (0.25s)
  }
}
