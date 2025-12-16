import { Controller, Post, Body, UseGuards, Request, Get, Param } from '@nestjs/common'
import { RatingsService } from './ratings.service'
import { AuthGuard } from '../auth/auth.guard'
import { RolesGuard } from '../auth/roles.guard'
import { Roles } from '../auth/roles.decorator'

@Controller('ratings')
export class RatingsController {
  constructor(private svc: RatingsService) {}

  @UseGuards(AuthGuard)
  @Post('submit')
  async submit(@Request() req: any, @Body() body: any) {
    const userId = req.user.sub
    const { storeId, value } = body
    const v = Number(value)
    if (v < 1 || v > 5) throw new Error('Invalid rating')
    return this.svc.submit(userId, Number(storeId), v)
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('OWNER')
  @Get('store/:id')
  async forStore(@Param('id') id: string) {
    return this.svc.forOwnerStore(Number(id))
  }
}
