import { Controller, Post, Get, Body, UseGuards } from '@nestjs/common';
import { TeamMemberService } from './team-member.service';
import { CreateTeamMemberDto } from './dto/create-team-member.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('team-members')
@UseGuards(JwtAuthGuard)
export class TeamMemberController {
  constructor(private readonly memberService: TeamMemberService) {}

  @Post()
  create(@Body() data: CreateTeamMemberDto) {
    return this.memberService.create(data);
  }

  @Get()
  getAll() {
    return this.memberService.findAll();
  }
}
