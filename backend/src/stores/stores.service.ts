import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class StoresService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const stores = await this.prisma.store.findMany({ include: { ratings: true } })
    return stores.map(s => ({ id: s.id, name: s.name, address: s.address, email: s.email, averageRating: average(s.ratings) }))
  }

  async findById(id: number) {
    const s = await this.prisma.store.findUnique({ where: { id }, include: { ratings: true } })
    if (!s) return null
    return { id: s.id, name: s.name, address: s.address, email: s.email, averageRating: average(s.ratings) }
  }

  async create(data: any) {
    return this.prisma.store.create({ data })
  }
}

function average(ratings: any[]) {
  if (!ratings || ratings.length === 0) return null
  const sum = ratings.reduce((a, b) => a + b.value, 0)
  return Number((sum / ratings.length).toFixed(1))
}
