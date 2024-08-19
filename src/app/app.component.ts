import { Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { CatalogService, Sort } from './catalog.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly catalog = inject(CatalogService);
  readonly rooms = ['All', 'Home', 'Office'];
  readonly saved = new Set<number>();

  toggle(id: number) {
    if (!this.saved.delete(id)) this.saved.add(id);
  }

  sortBy(value: string) {
    this.catalog.sort$.next(value as Sort);
  }
}
