import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

export interface SendMailOptions {
  subject: string;
  html: string;
  attachments?: { filename: string; content: Buffer }[];
}

@Injectable()
export class MailService implements OnModuleInit {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter;
  private mailFrom: string;
  private mailTo: string;

  constructor(private config: ConfigService) {}

  onModuleInit() {
    this.mailFrom = this.config.get<string>('MAIL_FROM', 'noreply@chixinasal.com');
    this.mailTo = this.config.get<string>('MAIL_TO', 'admin@chixinasal.com');

    const host = this.config.get<string>('SMTP_HOST', 'smtp.gmail.com');
    const port = this.config.get<number>('SMTP_PORT', 587);
    const secure = this.config.get<string>('SMTP_SECURE', 'false') === 'true';
    const user = this.config.get<string>('SMTP_USER', '');

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass: this.config.get<string>('SMTP_PASS', '') },
    });

    this.logger.log(`SMTP configured: ${host}:${port} (secure=${secure}, user=${user || '(empty)'})`);
    this.logger.log(`Mail from: ${this.mailFrom} → to: ${this.mailTo}`);

    if (!user) {
      this.logger.warn('SMTP_USER is empty — emails will likely fail. Set SMTP_USER and SMTP_PASS in .env');
    }
  }

  async send(options: SendMailOptions): Promise<void> {
    const attachmentInfo = options.attachments?.length
      ? ` with ${options.attachments.length} attachment(s): ${options.attachments.map(a => a.filename).join(', ')}`
      : '';

    this.logger.log(`Sending email: "${options.subject}" → ${this.mailTo}${attachmentInfo}`);

    try {
      const info = await this.transporter.sendMail({
        from: this.mailFrom,
        to: this.mailTo,
        subject: options.subject,
        html: options.html,
        attachments: options.attachments,
      });
      this.logger.log(`Email sent successfully (messageId=${info.messageId})`);
    } catch (error) {
      this.logger.error(`Failed to send email: "${options.subject}"`, error.stack || error.message);
      throw error;
    }
  }
}
