import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { AuthModule } from './auth/auth.module';
import { TeamModule } from './teams/team.module';
import { TeamMemberModule } from './teamMember/team-member.module';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // <-- env available everywhere
    }),

    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME || 'task_management',
      autoLoadEntities: true,
      synchronize: true,
    }),

    AuthModule,

    TasksModule,
    TeamModule,
    TeamMemberModule,
  ],
  controllers: [AppController], 
  providers: [AppService],
})
export class AppModule {}
