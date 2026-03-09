import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export enum FranchisePackage {
  KIOSK = 'Kiosk',
  STANDARD = 'Standard',
  PREMIUM = 'Premium',
}

export class CreateFranchiseInquiryDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsEnum(FranchisePackage)
  package: FranchisePackage;

  @IsNotEmpty()
  @IsString()
  location: string;

  @IsOptional()
  @IsString()
  message?: string;
}
