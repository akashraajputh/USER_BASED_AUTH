import { Module } from '@nestjs/common'
import { OwnerController } from './owner.controller'
import { PrismaModule } from '../prisma/prisma.module'
import { AuthModule } from '../auth/auth.module'

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [OwnerController]
})
export class OwnerModule {}
