import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TeamMember } from '../teamMember/team-member.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,

    @InjectRepository(TeamMember)
    private memberRepo: Repository<TeamMember>,
  ) {}

  async create(data: CreateTaskDto) {
    const task = this.taskRepo.create(data);

    if (data.assigneeId) {
      const member = await this.memberRepo.findOne({ where: { id: data.assigneeId } });
      if (!member) throw new NotFoundException('Assignee not found');
      task.assignee = member;
    }

    return this.taskRepo.save(task);
  }

  findAll() {
    return this.taskRepo.find({ relations: ['assignee'] });
  }

  async update(id: number, data: UpdateTaskDto) {
    const task = await this.taskRepo.findOne({ where: { id }, relations: ['assignee'] });
    if (!task) throw new NotFoundException('Task not found');

    if (data.assigneeId) {
      const member = await this.memberRepo.findOne({ where: { id: data.assigneeId } });
      if (!member) throw new NotFoundException('Assignee not found');
      task.assignee = member;
    }

    Object.assign(task, data);
    return this.taskRepo.save(task);
  }

  async remove(id: number) {
    const task = await this.taskRepo.findOne({ where: { id } });
    if (!task) throw new NotFoundException('Task not found');
    return this.taskRepo.remove(task);
  }
}
