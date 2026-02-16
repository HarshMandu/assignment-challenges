import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { CreateTeamDto } from './dto/create-team.dto'
import { TeamsService } from './teams.service'

@UseGuards(JwtAuthGuard)
@Controller('teams')
export class TeamsController {
  constructor(private svc: TeamsService) {}

  @Post()
  async create(@Body() body: CreateTeamDto) {
    return this.svc.create(body)
  }

  @Get()
  async list() {
    return this.svc.findAll()
  }
}
