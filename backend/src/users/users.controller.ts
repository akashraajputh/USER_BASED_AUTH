import { Controller, Get, Post, Body, Param, UseGuards, Patch, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '../auth/auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import * as bcrypt from 'bcrypt'

@Controller('users')
@UseGuards(AuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Roles('ADMIN')
  @Get()
  async list() {
    return this.usersService.findAll()
  }

  @Roles('ADMIN')
  @Get(':id')
  async get(@Param('id') id: string) {
    return this.usersService.findById(Number(id))
  }

  @Patch('password')
  async updatePassword(@Request() req: any, @Body() body: any) {
    const userId = req.user.sub
    const hashed = await bcrypt.hash(body.password, 10)
    return this.usersService.updatePassword(userId, hashed)
  }
}
