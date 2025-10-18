import * as todoRepositories from '../repositories/todo.repository.js';

export const listTodos = async () => await todoRepositories.getAllTodos();
export const createTodo = async (newtodo: any) => await todoRepositories.createTodo(newtodo);

export const getTodo = async(id: number) => {
    const existingTodo = await todoRepositories.getTodoById(id);
    if (!existingTodo) {
        throw new Error('Todo not found');
    }
      return existingTodo;

}