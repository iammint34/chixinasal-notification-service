import { Module } from '@nestjs/common';
import { MailModule } from '../mail/mail.module';
import { FranchiseController } from './franchise.controller';
import { FranchiseService } from './franchise.service';

@Module({
  imports: [MailModule],
  controllers: [FranchiseController],
  providers: [FranchiseService],
})
export class FranchiseModule {}
