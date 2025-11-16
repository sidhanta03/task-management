import { IsNotEmpty, IsEmail, IsNumber } from 'class-validator';

export class CreateTeamMemberDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsNumber()
  teamId: number;
}
