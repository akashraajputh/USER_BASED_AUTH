import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import * as bcrypt from 'bcrypt'
import * as jwt from 'jsonwebtoken'

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async signup(data: { name: string; email: string; address?: string; password: string; role?: string }) {
    const existing = await this.prisma.user.findUnique({ where: { email: data.email } })
    if (existing) throw new BadRequestException('Email already in use')
    const hashed = await bcrypt.hash(data.password, 10)
    const user = await this.prisma.user.create({ data: { name: data.name, email: data.email, address: data.address, password: hashed, role: data.role || 'USER' } })
    return { id: user.id, email: user.email }
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } })
    if (!user) throw new UnauthorizedException('Invalid credentials')
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) throw new UnauthorizedException('Invalid credentials')
    const payload = { sub: user.id, email: user.email, role: user.role }
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'change_this_secret', { expiresIn: '7d' })
    return { accessToken: token }
  }

  verifyToken(token: string) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET || 'change_this_secret') as any
    } catch (err) {
      throw new UnauthorizedException('Invalid token')
    }
  }
}
