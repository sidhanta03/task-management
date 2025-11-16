import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Team } from './team.entity';
import { CreateTeamDto } from './dto/create-team.dto';

@Injectable()
export class TeamService {
  constructor(
    @InjectRepository(Team)
    private teamRepo: Repository<Team>,
  ) {}

  create(data: CreateTeamDto) {
    const team = this.teamRepo.create(data);
    return this.teamRepo.save(team);
  }

  findAll() {
    return this.teamRepo.find({ relations: ['members'] });
  }

  async remove(id: number) {
    const team = await this.teamRepo.findOne({ where: { id } });
    if (!team) throw new NotFoundException('Team not found');
    return this.teamRepo.remove(team);
  }
}
