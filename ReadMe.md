# Book Management App

A simple book management application built with **Angular 21** (Standalone Components) for the frontend and **.NET Web API** for the backend. Users can **add, edit, delete, and view books** in a collection with inline editing support.

---

## Features

- List all books in a table
- Add new books via a form
- Inline editing of books with slide-out panel
- Delete books from the collection
- Form validation and two-way binding with `ngModel`

---

## Tech Stack

- **Frontend:** Angular 21, TypeScript
- **Backend:** .NET 8 Web API
- **HTTP Client:** Angular `HttpClient`
- **Styling:** CSS
- **Animations:** Slide panel for inline editing

---

## Getting Started

### Prerequisites

- Node.js ≥ 22
- Angular CLI ≥ 21
- .NET 8 SDK
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/InsafNilam/read-desk.git
cd read-desk
```

2. Install frontend dependencies:

```bash
cd BookApp
npm install
```

3. Run the backend:

```bash
cd BookApi
dotnet run
```

4. Run the Angular frontend:

```bash
cd BookApp
ng serve
```

5. Open the app in your browser:

```
http://localhost:4200
```

---

## Project Structure

```
BookApp/         # Angular frontend
  src/
    app/
      components/
        book-list/   # BookList component
        book-form/   # BookForm component
      models/
        book.ts      # Book interface
      services/
        book.service.ts
BookApi/            # .NET Web API backend
  Controllers/
  Models/
  Program.cs
```

---

## License

MIT © Insaf Nilam
