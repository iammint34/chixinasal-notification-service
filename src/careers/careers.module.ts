import { Module } from '@nestjs/common';
import { MailModule } from '../mail/mail.module';
import { CareersController } from './careers.controller';
import { CareersService } from './careers.service';

@Module({
  imports: [MailModule],
  controllers: [CareersController],
  providers: [CareersService],
})
export class CareersModule {}
