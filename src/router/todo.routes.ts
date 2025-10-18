import type { Express } from "express";
import * as todoController from "../controllers/todo.controllers.js";

const todoRoutes = (app:Express) => {
    app.get('/todos', todoController.getTodos);
    app.post('/todos', todoController.createTodo);
    app.get('/todos/:id', todoController.getTodoById);
}

export default todoRoutes;