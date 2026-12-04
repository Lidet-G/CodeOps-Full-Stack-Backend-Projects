import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class RestaurantsService {
  private readonly restaurants = [
    { id: 1, name: 'Bole Kitchen', area: 'Bole', open: true },
    { id: 2, name: 'Addis Traditional House', area: 'Piazza', open: true },
    { id: 3, name: 'Merkato Café', area: 'Merkato', open: false },
  ];

  findAll() { return this.restaurants; }
  findOne(id: number) {
    const restaurant = this.restaurants.find((item) => item.id === id);
    if (!restaurant) throw new NotFoundException('Restaurant not found');
    return restaurant;
  }
}
