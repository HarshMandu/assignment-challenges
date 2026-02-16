import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { CreateTaskDto } from './dto/create-task.dto'
import { UpdateTaskDto } from './dto/update-task.dto'
import { TasksService } from './tasks.service'

@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
  constructor(private svc: TasksService) {}

  @Post()
  async create(@Body() body: CreateTaskDto) {
    return this.svc.create(body)
  }

  @Get()
  async list() {
    return this.svc.findAll()
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.svc.findOne(Number(id))
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: UpdateTaskDto) {
    return this.svc.update(Number(id), body)
  }

  @Post(':id/assign')
  async assign(@Param('id') id: string, @Body() body: { memberId: number }) {
    return this.svc.assign(Number(id), body.memberId)
  }
}
