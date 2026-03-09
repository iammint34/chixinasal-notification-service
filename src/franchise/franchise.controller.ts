import { Body, Controller, Logger, Post } from '@nestjs/common';
import { FranchiseService } from './franchise.service';
import { CreateFranchiseInquiryDto } from './dto/create-franchise-inquiry.dto';

@Controller('api/franchise')
export class FranchiseController {
  private readonly logger = new Logger(FranchiseController.name);

  constructor(private franchiseService: FranchiseService) {}

  @Post()
  async create(@Body() dto: CreateFranchiseInquiryDto) {
    this.logger.log(`Incoming franchise inquiry from ${dto.email} (package=${dto.package}, location=${dto.location})`);
    try {
      await this.franchiseService.send(dto);
      this.logger.log(`Franchise inquiry processed successfully for ${dto.email}`);
      return { message: 'Franchise inquiry sent successfully' };
    } catch (error) {
      this.logger.error(`Failed to process franchise inquiry from ${dto.email}`, error.stack);
      throw error;
    }
  }
}
