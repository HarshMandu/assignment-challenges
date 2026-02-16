import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator'
import { TaskStatus } from '../task.entity'

export class UpdateTaskDto {
  @IsString() @IsOptional() title?: string
  @IsString() @IsOptional() description?: string
  @IsDateString() @IsOptional() dueDate?: string
  @IsEnum(TaskStatus) @IsOptional() status?: TaskStatus
}
