import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TeamMember } from './team-member.entity';
import { CreateTeamMemberDto } from './dto/create-team-member.dto';
import { Team } from '../teams/team.entity';

@Injectable()
export class TeamMemberService {
  constructor(
    @InjectRepository(TeamMember)
    private memberRepo: Repository<TeamMember>,
    @InjectRepository(Team)
    private teamRepo: Repository<Team>,
  ) {}

  async create(data: CreateTeamMemberDto) {
    const team = await this.teamRepo.findOne({ where: { id: data.teamId } });
    if (!team) throw new NotFoundException('Team not found');

    const member = this.memberRepo.create({ ...data, team });
    return this.memberRepo.save(member);
  }

  findAll() {
    return this.memberRepo.find({ relations: ['team', 'tasks'] });
  }
}
