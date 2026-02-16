import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { TeamMember } from './team-member.entity'

@Entity('teams')
export class Team {
  @PrimaryGeneratedColumn() id: number

  @Column() name: string

  @OneToMany(() => TeamMember, (m) => m.team, { cascade: true, eager: true })
  members: TeamMember[]

  @CreateDateColumn() createdAt: Date
  @UpdateDateColumn() updatedAt: Date
}
