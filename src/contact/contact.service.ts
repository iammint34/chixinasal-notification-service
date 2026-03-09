import { Injectable } from '@nestjs/common';
import { MailService } from '../mail/mail.service';
import { CreateContactMessageDto } from './dto/create-contact-message.dto';

@Injectable()
export class ContactService {
  constructor(private mail: MailService) {}

  async send(dto: CreateContactMessageDto): Promise<void> {
    const html = `
      <h2>New Contact Form Submission</h2>
      <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse">
        <tr><td><strong>Name</strong></td><td>${dto.name}</td></tr>
        <tr><td><strong>Email</strong></td><td>${dto.email}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${dto.phone || 'N/A'}</td></tr>
        <tr><td><strong>Subject</strong></td><td>${dto.subject}</td></tr>
        <tr><td><strong>Message</strong></td><td>${dto.message}</td></tr>
      </table>
    `;

    await this.mail.send({
      subject: `[Contact] ${dto.subject} — ${dto.name}`,
      html,
    });
  }
}
