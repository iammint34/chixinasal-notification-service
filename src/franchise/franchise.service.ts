import { Injectable } from '@nestjs/common';
import { MailService } from '../mail/mail.service';
import { CreateFranchiseInquiryDto } from './dto/create-franchise-inquiry.dto';

@Injectable()
export class FranchiseService {
  constructor(private mail: MailService) {}

  async send(dto: CreateFranchiseInquiryDto): Promise<void> {
    const html = `
      <h2>New Franchise Inquiry</h2>
      <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse">
        <tr><td><strong>Name</strong></td><td>${dto.name}</td></tr>
        <tr><td><strong>Email</strong></td><td>${dto.email}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${dto.phone || 'N/A'}</td></tr>
        <tr><td><strong>Package</strong></td><td>${dto.package}</td></tr>
        <tr><td><strong>Desired Location</strong></td><td>${dto.location}</td></tr>
        <tr><td><strong>Message</strong></td><td>${dto.message || 'N/A'}</td></tr>
      </table>
    `;

    await this.mail.send({
      subject: `[Franchise] ${dto.package} Package — ${dto.name}`,
      html,
    });
  }
}
