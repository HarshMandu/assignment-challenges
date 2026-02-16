import { Injectable } from '@nestjs/common'

export type DemoUser = { id: number; username: string }

@Injectable()
export class UsersService {
  private demoUser = {
    id: 1,
    username: process.env.DEMO_USERNAME || 'admin',
    password: process.env.DEMO_PASSWORD || 'Password123!',
  }

  async findByUsername(username: string) {
    if (username === this.demoUser.username) {
      // do not return password in real apps
      return { id: this.demoUser.id, username: this.demoUser.username, password: this.demoUser.password }
    }
    return null
  }
}
