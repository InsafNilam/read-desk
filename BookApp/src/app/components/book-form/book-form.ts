import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookForm implements OnChanges {
  @Input() book: Book | null = null;
  @Output() save = new EventEmitter<Book>();

  formBook: Book = {
    id: 0,
    title: '',
    author: '',
    isbn: '',
    publicationDate: '',
  };

  constructor(private service: BookService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['book'] && this.book) {
      this.formBook = { ...this.book }; // populate form when editing
    }
  }

  submit() {
    if (this.formBook.id) {
      // Edit mode — emit to parent to handle
      this.save.emit(this.formBook);
    } else {
      // Add mode — call service directly
      this.service.addBook(this.formBook).subscribe(() => {
        alert('Book added!');
        this.resetForm();
      });
    }
  }

  private resetForm() {
    this.formBook = { id: 0, title: '', author: '', isbn: '', publicationDate: '' };
  }
}
