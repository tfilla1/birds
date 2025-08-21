
using Microsoft.AspNetCore.Mvc;

namespace TodoApp.Controllers;

[ApiController]
[Route("[controller]")]
public class TodoController : ControllerBase
{

    private static readonly List<Todo> TodoList = new List<Todo>()
    {
    new Todo { Id = 1, Title = "Thing One", Description = "Thing One Description", CreatedAt = DateTime.Now, IsComplete = false },
    new Todo { Id = 2, Title = "Thing Two", Description = "Thing Two Description", CreatedAt = DateTime.Now, IsComplete = false },

    };

    private readonly ILogger<TodoController> _logger;

    public TodoController(ILogger<TodoController> logger)
    {
        _logger = logger;
    }

    [HttpPost]
    public ActionResult UpsertTodo(Todo todo)
    {
        var existingTodo = TodoList.FirstOrDefault(t => t.Title == todo.Title);
        if (existingTodo != null)
        {
            existingTodo.Description = todo.Description;
            existingTodo.IsComplete = todo.IsComplete;
        }
        else
        {
            TodoList.Add(todo);
        }

        return Ok();
    }


    [HttpGet(Name = "GetTodoList")]
    public IEnumerable<Todo> Get()
    {
        return TodoList.ToArray();
    }
}