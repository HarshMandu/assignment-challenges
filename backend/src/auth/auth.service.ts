import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { UsersService } from './users.service'

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService, private jwtService: JwtService) {}

  async validateUser(username: string, pass: string) {
    const user = await this.usersService.findByUsername(username)
    if (!user) return null
    if (user.password !== pass) return null
    return { id: user.id, username: user.username }
  }

  async login(username: string, password: string) {
    const user = await this.validateUser(username, password)
    if (!user) throw new UnauthorizedException('Invalid credentials')
    const payload = { username: user.username, sub: user.id }
    return { access_token: this.jwtService.sign(payload) }
  }
}
