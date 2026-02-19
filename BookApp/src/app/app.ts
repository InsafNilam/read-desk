import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BookForm } from './components/book-form/book-form';
import { BookList } from './components/book-list/book-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BookForm, BookList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('BookApp');
}
