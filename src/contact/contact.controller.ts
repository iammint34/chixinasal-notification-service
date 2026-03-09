import { Body, Controller, Logger, Post } from '@nestjs/common';
import { ContactService } from './contact.service';
import { CreateContactMessageDto } from './dto/create-contact-message.dto';

@Controller('api/contact')
export class ContactController {
  private readonly logger = new Logger(ContactController.name);

  constructor(private contactService: ContactService) {}

  @Post()
  async create(@Body() dto: CreateContactMessageDto) {
    this.logger.log(`Incoming contact message from ${dto.email} (subject=${dto.subject})`);
    try {
      await this.contactService.send(dto);
      this.logger.log(`Contact message processed successfully for ${dto.email}`);
      return { message: 'Message sent successfully' };
    } catch (error) {
      this.logger.error(`Failed to process contact message from ${dto.email}`, error.stack);
      throw error;
    }
  }
}
