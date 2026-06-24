import { IsNotEmpty, IsObject, IsOptional } from 'class-validator';

export class CreateSellerApplicationDto {
  @IsNotEmpty()
  shopName: string;

  @IsOptional()
  @IsObject()
  documents?: Record<string, any>;
}
