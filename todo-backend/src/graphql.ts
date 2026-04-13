
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export interface CreateTodoInput {
    title: string;
}

export interface UpdateTodoInput {
    id: number;
    title?: Nullable<string>;
    completed?: Nullable<boolean>;
}

export interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

export interface IQuery {
    todos(): Todo[] | Promise<Todo[]>;
}

export interface IMutation {
    createTodo(input: CreateTodoInput): Todo | Promise<Todo>;
    updateTodo(input: UpdateTodoInput): Todo | Promise<Todo>;
    removeTodo(id: number): Todo | Promise<Todo>;
}

type Nullable<T> = T | null;
