import type { Request, Response } from "express";
import { getPool } from "../db/config.js";
import { request } from "http";
import * as todoService from '../services/todo.service.js';


export const getTodos = async (req:Request, res:Response) => {
    try {
        const todos = await todoService.listTodos();
        res.status(200).json(todos);

    } catch (error) {
        res.status(500).json({ message: "Internal Server error" });
    }
}

export const createTodo = async (req:Request, res:Response) => {
    
    try {
         const newtodo = req.body;
         const result = await todoService.createTodo(newtodo);
         res.status(201).json(result);
        } catch (error) {
        res.status(500).json({ message: "Internal Server error" });
    }
}

export const getTodoById = async (req: Request, res: Response) => {
    const idParam = req.params.id;
    if (!idParam) {
        res.status(400).json({ message: "Missing id parameter" });
        return;
    }
    const id = parseInt(idParam, 10);
    if (Number.isNaN(id)) {
        res.status(400).json({ message: "Invalid id parameter" });
        return;
    }
    try {
        const todo = await todoService.getTodo(id);
        res.status(200).json(todo);
    
    } catch (error: any) {
        if (error.message === 'Todo not found') {
            res.status(404).json({ message: "Todo not found" });
            return;
        }
        res.status(500).json({ message: "Internal Server error" });
    }
}