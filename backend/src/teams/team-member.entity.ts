import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { Team } from './team.entity'

@Entity('team_members')
export class TeamMember {
  @PrimaryGeneratedColumn() id: number

  @Column() name: string

  @Column() email: string

  @ManyToOne(() => Team, (t) => t.members, { onDelete: 'CASCADE' })
  team: Team
}
