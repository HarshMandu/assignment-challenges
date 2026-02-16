import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Task } from './task.entity'
import { TasksController } from './tasks.controller'
import { TasksService } from './tasks.service'
import { TeamMember } from '../teams/team-member.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Task, TeamMember])],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
