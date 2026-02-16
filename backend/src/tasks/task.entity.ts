import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { TeamMember } from '../teams/team-member.entity'

export enum TaskStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
  BLOCKED = 'BLOCKED',
}

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn() id: number

  @Column() title: string

  @Column('text', { nullable: true }) description?: string

  @Column({ nullable: true, type: 'datetime' }) dueDate?: Date

  @Column({ type: 'varchar', length: 30, default: TaskStatus.OPEN }) status: TaskStatus

  @ManyToOne(() => TeamMember, { eager: true, nullable: true })
  assignee?: TeamMember

  @CreateDateColumn() createdAt: Date
  @UpdateDateColumn() updatedAt: Date
}
