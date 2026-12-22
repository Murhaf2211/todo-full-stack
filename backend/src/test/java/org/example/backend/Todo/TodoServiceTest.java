package org.example.backend.Todo;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.*;

class TodoServiceTest {

    private TodoService todoService;

    @BeforeEach
    void setUp() {
        todoService = new TodoService(new TodoRepository());
    }

    @Test
    void getAllContainsSeedTodo() {
        assertEquals(1, todoService.getAll().size());
        assertEquals("Test", todoService.getAll().get(0).description());
    }

    @Test
    void saveAssignsAnId() {
        Todo saved = todoService.save(new Todo("Learn Spring Boot", TodoStatus.OPEN));

        assertNotNull(saved.id());
        assertFalse(saved.id().isBlank());
        assertEquals("Learn Spring Boot", saved.description());
        assertEquals(TodoStatus.OPEN, saved.status());
        assertTrue(todoService.getById(saved.id()).isPresent());
    }

    @Test
    void updateTodoChangesDescriptionAndStatus() {
        Todo saved = todoService.save(new Todo("Draft", TodoStatus.OPEN));

        Todo updated = todoService.updateTodo(saved.id(),
                new Todo(saved.id(), "Finished draft", TodoStatus.DONE));

        assertEquals(saved.id(), updated.id());
        assertEquals("Finished draft", updated.description());
        assertEquals(TodoStatus.DONE, updated.status());
    }

    @Test
    void updateUnknownTodoThrowsNotFound() {
        assertThrows(ResponseStatusException.class, () ->
                todoService.updateTodo("missing", new Todo("missing", "Nope", TodoStatus.OPEN)));
    }

    @Test
    void deleteRemovesTodo() {
        Todo saved = todoService.save(new Todo("Delete me", TodoStatus.IN_PROGRESS));

        todoService.delete(saved.id());

        assertTrue(todoService.getById(saved.id()).isEmpty());
    }
}
