import { Type } from 'class-transformer';
import { IsOptional, IsPositive } from 'class-validator';

export class PaginationDto {
  @IsPositive({ message: 'Page number must be a positive integer' })
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @IsPositive({ message: 'Limit must be a positive integer' })
  @IsOptional()
  @Type(() => Number)
  limit?: number = 10;
}
