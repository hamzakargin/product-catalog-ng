import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  combineLatest,
  debounceTime,
  delay,
  map,
  of,
  shareReplay,
  startWith,
} from 'rxjs';

export interface Product {
  id: number;
  name: string;
  room: 'Home' | 'Office';
  price: number;
}

export type Sort = 'name' | 'low' | 'high';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  readonly room$ = new BehaviorSubject<string>('All');
  readonly search$ = new BehaviorSubject('');
  readonly sort$ = new BehaviorSubject<Sort>('name');

  private readonly products$: Observable<Product[]> = of<Product[]>([
    { id: 1, name: 'Lamp', room: 'Home', price: 48 },
    { id: 2, name: 'Desk', room: 'Office', price: 220 },
    { id: 3, name: 'Vase', room: 'Home', price: 24 },
    { id: 4, name: 'Chair', room: 'Office', price: 130 },
    { id: 5, name: 'Shelf', room: 'Home', price: 75 },
    { id: 6, name: 'Pinboard', room: 'Office', price: 32 },
  ]).pipe(delay(200), shareReplay(1));

  readonly results$ = combineLatest([
    this.products$,
    this.room$,
    this.search$.pipe(debounceTime(150), startWith('')),
    this.sort$,
  ]).pipe(
    map(([products, room, search, sort]) =>
      products
        .filter(product => room === 'All' || product.room === room)
        .filter(product => product.name.toLowerCase().includes(search.trim().toLowerCase()))
        .sort((a, b) => {
          if (sort === 'name') return a.name.localeCompare(b.name);
          return sort === 'low' ? a.price - b.price : b.price - a.price;
        }),
    ),
  );
}
