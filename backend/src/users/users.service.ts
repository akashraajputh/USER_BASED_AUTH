






















































import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.user.create({ data })
  }

  async findAll() {
    return this.prisma.user.findMany({ select: { id: true, name: true, email: true, address: true, role: true } })
  }

  async findById(id: number) {
    const u = await this.prisma.user.findUnique({ where: { id } })
    if (!u) throw new NotFoundException()
    return u
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } })
  }

  async updatePassword(id: number, hashed: string) {
    return this.prisma.user.update({ where: { id }, data: { password: hashed } })
  }
}

