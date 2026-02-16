import { IsArray, IsEmail, IsNotEmpty, IsString, ValidateNested } from 'class-validator'
import { Type } from 'class-transformer'

class MemberDto {
  @IsString() @IsNotEmpty() name: string
  @IsEmail() email: string
}

export class CreateTeamDto {
  @IsString() @IsNotEmpty() name: string
  @IsArray() @ValidateNested({ each: true }) @Type(() => MemberDto) members: MemberDto[]
}
