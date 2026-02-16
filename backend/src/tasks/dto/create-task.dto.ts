import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator'
import { TaskStatus } from '../task.entity'

export class CreateTaskDto {
  @IsString() @IsNotEmpty() title: string
  @IsString() @IsOptional() description?: string
  @IsDateString() @IsOptional() dueDate?: string
  @IsNumber() @IsOptional() assigneeId?: number
  @IsEnum(TaskStatus) @IsOptional() status?: TaskStatus
}
