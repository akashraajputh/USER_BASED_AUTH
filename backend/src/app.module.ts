import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { StoresModule } from './stores/stores.module';
import { RatingsModule } from './ratings/ratings.module';
import { OwnerModule } from './owner/owner.module';

@Module({
  imports: [PrismaModule, AuthModule, AdminModule, UsersModule, StoresModule, RatingsModule, OwnerModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
