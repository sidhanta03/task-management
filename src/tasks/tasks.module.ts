import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { Task } from './task.entity';
import { TeamMember } from '../teamMember/team-member.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Task, TeamMember])],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
