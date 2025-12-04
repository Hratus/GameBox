import { IsNotEmpty, IsInt, Min, Max, IsString } from 'class-validator';

export class CreateAssessmentDto {
  @IsNotEmpty()
  @IsInt()
  gameId: number;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  @Max(5) 
  score: number;

  @IsString()
  comment: string;
}
