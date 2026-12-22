import { Injectable } from '@nestjs/common';
import { Listing } from './listing.interface.js';

@Injectable()
export class ListingService {
    private readonly listings: Listing[] = []
    private nextId: number = 1;
    
}
