import { Controller, Post, Get, Body, UseGuards } from '@nestjs/common';
import { TeamService } from './team.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('teams')
@UseGuards(JwtAuthGuard)
export class TeamController {
  constructor(private readonly teamService: TeamService) {}

  @Post()
  create(@Body() data: CreateTeamDto) {
    return this.teamService.create(data);
  }

  @Get()
  getAll() {
    return this.teamService.findAll();
  }
}
