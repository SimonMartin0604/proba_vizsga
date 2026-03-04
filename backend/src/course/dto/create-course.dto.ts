import { IsEnum, IsNotEmpty, IsNumber, IsPositive, IsString } from "class-validator";

export class CreateCourseDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  @IsEnum(['solo', 'partner', 'group'])
  type: string;

  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  length: number;

  @IsNotEmpty()
  @IsString()
  instructor: string;
}
