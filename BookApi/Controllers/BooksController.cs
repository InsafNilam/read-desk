using Microsoft.AspNetCore.Mvc;
using BookApi.Models;
using BookApi.Services;

namespace BookApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BooksController : ControllerBase
    {
        private readonly BookService _service;

        public BooksController(BookService service)
        {
            _service = service;
        }

        // GET: api/books
        [HttpGet]
        public ActionResult<List<Book>> GetAll()
        {
            return Ok(_service.GetAll());
        }

        // GET: api/books/5
        [HttpGet("{id}")]
        public ActionResult<Book> GetById(int id)
        {
            var book = _service.GetById(id);
            if (book == null) return NotFound();
            return Ok(book);
        }

        // POST: api/books
        [HttpPost]
        public ActionResult<Book> Add(Book book)
        {
            var created = _service.Add(book);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        // PUT: api/books/5
        [HttpPut("{id}")]
        public IActionResult Update(int id, Book book)
        {
            if (!_service.Update(id, book))
                return NotFound();

            return NoContent();
        }

        // DELETE: api/books/5
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            if (!_service.Delete(id))
                return NotFound();

            return NoContent();
        }
    }
}
