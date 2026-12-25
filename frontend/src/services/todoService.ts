import axios from 'axios';

export type TodoStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';

export interface Todo {
    id: string;
    description: string;
    status: TodoStatus;
}

const API_URL = "/api/todo";  // Vite proxy sends it to http://localhost:8080

export const getTodos = async (): Promise<Todo[]> => {
    const response = await axios.get<Todo[]>(API_URL);
    return response.data;
};

export const addTodo = async (description: string): Promise<Todo> => {
    const response = await axios.post<Todo>(API_URL, { description, status: 'OPEN' });
    return response.data;
};

export const deleteTodo = async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
};

export const updateTodo = async (todo: Todo): Promise<Todo> => {
    const response = await axios.put<Todo>(`${API_URL}/${todo.id}`, todo);
    return response.data;
};
