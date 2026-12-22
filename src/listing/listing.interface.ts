export interface Listing {
    id: number;
    title: string;
    description: string;
    priceCent: number;
    categoryId: number;
    createdAt: Date;


    
}

export type CreateListingDto = Omit<Listing, 'id' | 'createdAt'>;
export type UpdateListingDto = Partial<CreateListingDto>;