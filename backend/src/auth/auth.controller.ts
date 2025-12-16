import { Controller, Post, Body } from '@nestjs/common'
import { AuthService } from './auth.service'

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('signup')
  async signup(@Body() body: any) {
    return this.auth.signup(body)
  }

  @Post('login')
  async login(@Body() body: any) {
    const { email, password } = body
    return this.auth.login(email, password)
  }
}
