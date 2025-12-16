import { Controller, Get, UseGuards, Request } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { AuthGuard } from '../auth/auth.guard'
import { RolesGuard } from '../auth/roles.guard'
import { Roles } from '../auth/roles.decorator'

@Controller('owner')
@UseGuards(AuthGuard, RolesGuard)
@Roles('OWNER')
export class OwnerController {
  constructor(private prisma: PrismaService) {}

  @Get('dashboard')
  async dashboard(@Request() req: any) {
    const ownerId = req.user.sub
    const stores = await this.prisma.store.findMany({ where: { ownerId }, include: { ratings: { include: { user: true } } } })
    return stores.map(s => ({ id: s.id, name: s.name, address: s.address, averageRating: s.ratings.length ? (s.ratings.reduce((a,b)=>a+b.value,0)/s.ratings.length).toFixed(1) : null, ratings: s.ratings }))
  }
}
