import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export enum ContactSubject {
  GENERAL = 'general',
  FRANCHISE = 'franchise',
  CAREERS = 'careers',
  FEEDBACK = 'feedback',
  COMPLAINT = 'complaint',
  PARTNERSHIP = 'partnership',
}

export class CreateContactMessageDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsEnum(ContactSubject)
  subject: ContactSubject;

  @IsNotEmpty()
  @IsString()
  message: string;
}
