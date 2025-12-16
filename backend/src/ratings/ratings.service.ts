import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class RatingsService {
  constructor(private prisma: PrismaService) {}

  async submit(userId: number, storeId: number, value: number) {
    // if user already rated, update
    const existing = await this.prisma.rating.findFirst({ where: { userId, storeId } })
    if (existing) {
      return this.prisma.rating.update({ where: { id: existing.id }, data: { value } })
    }
    return this.prisma.rating.create({ data: { userId, storeId, value } })
  }

  async forOwnerStore(storeId: number) {
    return this.prisma.rating.findMany({ where: { storeId }, include: { user: true } })
  }
}
