import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module.js';
import { ListingModule } from './listing/listing.module.js';
import { ListingService } from './listing/listing.service.js';

@Module({
  imports: [HealthModule, ListingModule],
  providers: [ListingService],
})
export class AppModule {}
