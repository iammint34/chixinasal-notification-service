import { Injectable } from '@nestjs/common';
import { MailService } from '../mail/mail.service';
import { CreateApplicationDto } from './dto/create-application.dto';

@Injectable()
export class CareersService {
  constructor(private mail: MailService) {}

  async send(
    dto: CreateApplicationDto,
    resume?: { filename: string; content: Buffer },
  ): Promise<void> {
    const html = `
      <h2>New Career Application</h2>
      <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse">
        <tr><td><strong>Name</strong></td><td>${dto.name}</td></tr>
        <tr><td><strong>Email</strong></td><td>${dto.email}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${dto.phone || 'N/A'}</td></tr>
        <tr><td><strong>Position</strong></td><td>${dto.position}</td></tr>
        <tr><td><strong>Message</strong></td><td>${dto.message || 'N/A'}</td></tr>
      </table>
      ${resume ? '<p>Resume attached.</p>' : '<p>No resume attached.</p>'}
    `;

    await this.mail.send({
      subject: `[Careers] ${dto.position} — ${dto.name}`,
      html,
      attachments: resume ? [resume] : undefined,
    });
  }
}
