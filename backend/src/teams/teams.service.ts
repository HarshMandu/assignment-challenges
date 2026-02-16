import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Team } from './team.entity'
import { CreateTeamDto } from './dto/create-team.dto'

@Injectable()
export class TeamsService {
  constructor(@InjectRepository(Team) private repo: Repository<Team>) {}

  async create(createDto: CreateTeamDto) {
    const team = this.repo.create({ name: createDto.name, members: createDto.members })
    return this.repo.save(team)
  }

  async findAll() {
    return this.repo.find()
  }

  async findMemberById(memberId: number) {
    // lookup in members relation
    return this.repo.createQueryBuilder('team')
      .leftJoinAndSelect('team.members', 'member')
      .where('member.id = :memberId', { memberId })
      .getOne()
  }
}
