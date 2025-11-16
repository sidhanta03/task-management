import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Team } from '../teams/team.entity';
import { Task } from '../tasks/task.entity';

@Entity()
export class TeamMember {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @ManyToOne(() => Team, (team) => team.members, {
    onDelete: 'CASCADE', // if team deleted, members are deleted
  })
  team: Team;

  @OneToMany(() => Task, (task) => task.assignee)
  tasks: Task[];
}
