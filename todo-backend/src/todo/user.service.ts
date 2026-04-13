import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  // READ (All)
  async findAll() {
    return this.prisma.user.findMany();
  }

  // CREATE
  async create(data: { name: string; email: string }) {
    return this.prisma.user.create({ data });
  }

  // UPDATE
  async update(id: number, data: { name?: string; email?: string }) {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  // DELETE
  async remove(id: number) {
    return this.prisma.user.delete({ where: { id } });
  }
}