import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Task, TaskStatus } from './task.entity'
import { CreateTaskDto } from './dto/create-task.dto'
import { UpdateTaskDto } from './dto/update-task.dto'
import { TeamMember } from '../teams/team-member.entity'

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task) private repo: Repository<Task>,
    @InjectRepository(TeamMember) private memberRepo: Repository<TeamMember>,
  ) {}

  async create(dto: CreateTaskDto) {
    const task = new Task()
    task.title = dto.title
    task.description = dto.description
    task.status = dto.status ?? TaskStatus.OPEN
    if (dto.dueDate) task.dueDate = new Date(dto.dueDate)
    if (dto.assigneeId) {
      const member = await this.memberRepo.findOneBy({ id: dto.assigneeId })
      if (member) task.assignee = member
    }
    return this.repo.save(task)
  }

  async findAll() {
    return this.repo.find({ relations: ['assignee'] })
  }

  async findOne(id: number) {
    const t = await this.repo.findOne({ where: { id }, relations: ['assignee'] })
    if (!t) throw new NotFoundException('Task not found')
    return t
  }

  async update(id: number, dto: UpdateTaskDto) {
    const task = await this.findOne(id)
    if (dto.title) task.title = dto.title
    if (dto.description) task.description = dto.description
    if (dto.dueDate) task.dueDate = new Date(dto.dueDate)
    if (dto.status) task.status = dto.status
    return this.repo.save(task)
  }

  async assign(id: number, memberId: number) {
    const task = await this.findOne(id)
    const member = await this.memberRepo.findOneBy({ id: memberId })
    if (!member) throw new NotFoundException('Member not found')
    task.assignee = member
    return this.repo.save(task)
  }
}
