import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common'
import { StoresService } from './stores.service'
import { AuthGuard } from '../auth/auth.guard'
import { RolesGuard } from '../auth/roles.guard'
import { Roles } from '../auth/roles.decorator'

@Controller('stores')
export class StoresController {
  constructor(private svc: StoresService) {}

  @Get()
  async list() {
    return this.svc.findAll()
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.svc.findById(Number(id))
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Post()
  async create(@Body() body: any) {
    return this.svc.create(body)
  }
}
