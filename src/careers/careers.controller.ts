import { Controller, Logger, Post, Req, BadRequestException } from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CareersService } from './careers.service';
import { CreateApplicationDto } from './dto/create-application.dto';

const ALLOWED_MIMES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

@Controller('api/careers')
export class CareersController {
  private readonly logger = new Logger(CareersController.name);

  constructor(private careersService: CareersService) {}

  @Post()
  async create(@Req() req: FastifyRequest) {
    this.logger.log('Incoming career application (multipart)');

    const parts = req.parts();
    const fields: Record<string, string> = {};
    let resume: { filename: string; content: Buffer } | undefined;

    for await (const part of parts) {
      if (part.type === 'file') {
        if (part.fieldname === 'resume') {
          this.logger.log(`Resume file received: "${part.filename}" (${part.mimetype}, ${part.file.bytesRead || 'unknown'} bytes)`);
          if (!ALLOWED_MIMES.includes(part.mimetype)) {
            this.logger.warn(`Rejected file "${part.filename}" — invalid mimetype: ${part.mimetype}`);
            throw new BadRequestException(
              'Invalid file type. Only PDF, DOC, and DOCX are accepted.',
            );
          }
          const buffer = await part.toBuffer();
          this.logger.log(`Resume buffered: ${buffer.length} bytes`);
          resume = { filename: part.filename, content: buffer };
        } else {
          this.logger.warn(`Unexpected file field ignored: "${part.fieldname}"`);
        }
      } else {
        fields[part.fieldname] = part.value as string;
      }
    }

    this.logger.log(`Parsed fields: ${Object.keys(fields).join(', ')}`);

    const dto = plainToInstance(CreateApplicationDto, fields);
    const errors = await validate(dto, { whitelist: true });
    if (errors.length > 0) {
      const messages = errors.flatMap((e) => Object.values(e.constraints || {}));
      this.logger.warn(`Validation failed: ${messages.join('; ')}`);
      throw new BadRequestException(messages);
    }

    try {
      await this.careersService.send(dto, resume);
      this.logger.log(`Career application processed successfully for ${dto.email} (position=${dto.position}, resume=${resume ? 'yes' : 'no'})`);
      return { message: 'Application submitted successfully' };
    } catch (error) {
      this.logger.error(`Failed to process career application from ${dto.email}`, error.stack);
      throw error;
    }
  }
}
