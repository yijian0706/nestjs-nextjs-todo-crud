import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { TodoService } from './todo.service';

@Resolver('Todo')
export class TodoResolver {
  constructor(private readonly todoService: TodoService) {}

  @Query('todos')
  async getTodos() {
    return this.todoService.findAll();
  }

  @Mutation('createTodo')
  async create(@Args('input') input: { title: string }) {
    return this.todoService.create(input.title);
  }

  @Mutation('updateTodo')
  async update(@Args('input') input: { id: number, title?: string, completed?: boolean }) {
    const { id, ...data } = input;
    return this.todoService.update(id, data);
  }

  @Mutation('removeTodo')
  async remove(@Args('id') id: number) {
    return this.todoService.remove(id);
  }
}