import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class TodoService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.todo.findMany();
  }

  async create(title: string) {
    return this.prisma.todo.create({ data: { title } });
  }

  async update(id: number, data: { title?: string; completed?: boolean }) {
    return this.prisma.todo.update({ where: { id }, data });
  }

  async remove(id: number) {
    return this.prisma.todo.delete({ where: { id } });
  }
}