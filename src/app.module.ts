import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MailModule } from './mail/mail.module';
import { ContactModule } from './contact/contact.module';
import { FranchiseModule } from './franchise/franchise.module';
import { CareersModule } from './careers/careers.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MailModule,
    ContactModule,
    FranchiseModule,
    CareersModule,
  ],
})
export class AppModule {}
