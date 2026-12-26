import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateTodoDto, UpdateTodoDto } from './todos.schema.js';

export interface Todo {
  id: number;
  todo: string;
  description: string;
  isFinished: boolean;
}

@Injectable()
export class TodosService {
  private todos: Todo[] = [];
  private nextId = 1;

  create(data: CreateTodoDto): Todo {
    const todo: Todo = { id: this.nextId++, ...data };
    this.todos.push(todo);
    return todo;
  }

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo {
    const todo = this.todos.find((x) => x.id === id);
    if (!todo) throw new NotFoundException(`Todo ${id} not found`);
    return todo;
  }

  update(id: number, data: UpdateTodoDto): Todo {
    const index = this.todos.findIndex((x) => x.id === id);
    if (index === -1) throw new NotFoundException(`Todo ${id} not found`);

    const updated: Todo = { ...this.todos[index], ...data, id };
    this.todos[index] = updated;
    return updated;
  }

  delete(id: number): Todo {
    const index = this.todos.findIndex((x) => x.id === id);
    if (index === -1) throw new NotFoundException(`Todo ${id} not found`);

    const [removed] = this.todos.splice(index, 1);
    return removed;
  }
}
