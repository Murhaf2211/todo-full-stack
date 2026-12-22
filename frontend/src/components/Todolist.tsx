import React, { useEffect, useState } from 'react';
import { addTodo, deleteTodo, getTodos, updateTodo, Todo, TodoStatus } from '../services/todoService';
import { Alert, Card, Button, Container, Row, Col, Form } from 'react-bootstrap';
import { Translation } from '../i18n';

const statusOptions: TodoStatus[] = ['OPEN', 'IN_PROGRESS', 'DONE'];

const TodoList: React.FC<{ t: Translation }> = ({ t }) => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [newTodo, setNewTodo] = useState<string>('');
    const [editingTodoId, setEditingTodoId] = useState<string | null>(null);
    const [editText, setEditText] = useState<string>('');
    const [status, setStatus] = useState<TodoStatus>('OPEN');
    const [loadError, setLoadError] = useState<boolean>(false);

    useEffect(() => {
        loadTodos();
    }, []);

    const loadTodos = async () => {
        try {
            setTodos(await getTodos());
            setLoadError(false);
        } catch {
            setLoadError(true);
        }
    };

    const handleEdit = (todo: Todo) => {
        setEditingTodoId(todo.id);
        setEditText(todo.description);
        setStatus(todo.status ?? 'OPEN');
    };

    const handleSaveEdit = async (todo: Todo) => {
        await updateTodo({ ...todo, description: editText, status });
        setEditingTodoId(null);
        setEditText('');
        loadTodos();
    };

    const handleCancelEdit = () => {
        setEditingTodoId(null);
    };

    const handleAddTodo = async (event: React.FormEvent) => {
        event.preventDefault();
        if (newTodo.trim() !== '') {
            await addTodo(newTodo.trim());
            setNewTodo('');
            loadTodos();
        }
    };

    const handleDeleteTodo = async (id: string) => {
        await deleteTodo(id);
        loadTodos();
    };

    return (
        <Container className="mt-5" id="todos">
            <h1 className="text-center mb-4">{t.title}</h1>

            {loadError && <Alert variant="warning">{t.loadError}</Alert>}

            <Form className="mb-4" onSubmit={handleAddTodo}>
                <Form.Group className="mb-3" controlId="newTodo">
                    <Form.Control
                        type="text"
                        placeholder={t.placeholder}
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                    />
                </Form.Group>
                <Button variant="primary" type="submit">
                    {t.addTodo}
                </Button>
            </Form>

            {!loadError && todos.length === 0 && (
                <p className="text-center text-muted">{t.empty}</p>
            )}

            <Row>
                {todos.map((todo) => (
                    <Col key={todo.id} md={4} className="mb-3">
                        <Card bg="light">
                            <Card.Body>
                                {editingTodoId === todo.id ? (
                                    <>
                                        <input
                                            value={editText}
                                            onChange={(e) => setEditText(e.target.value)}
                                        />
                                        <select
                                            value={status}
                                            onChange={(e) => setStatus(e.target.value as TodoStatus)}
                                        >
                                            {statusOptions.map((option) => (
                                                <option key={option} value={option}>
                                                    {t.statuses[option]}
                                                </option>
                                            ))}
                                        </select>
                                        <Button
                                            className="mt-2" variant="primary"
                                            onClick={() => handleSaveEdit(todo)}
                                        >
                                            {t.save}
                                        </Button>
                                        <Button
                                            className="mt-2" variant="secondary"
                                            onClick={handleCancelEdit}
                                        >
                                            {t.cancel}
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <Card.Title>{todo.description}</Card.Title>
                                        <Card.Text>
                                            {t.status}: {t.statuses[todo.status ?? 'OPEN']}
                                        </Card.Text>
                                        <Button
                                            variant="danger"
                                            className="ms-2"
                                            onClick={() => handleDeleteTodo(todo.id)}
                                        >
                                            {t.delete}
                                        </Button>
                                        <Button
                                            variant="secondary"
                                            className="ms-2"
                                            onClick={() => handleEdit(todo)}
                                        >
                                            {t.edit}
                                        </Button>
                                    </>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default TodoList;
