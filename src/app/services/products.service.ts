import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';
// Correct relative path to environments folder (one level up from services)
import { environment } from '../environments/environment';
import { MOCK_PRODUCTS, getFeaturedProducts } from '../mocks/mock-products';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);
  private base = environment.apiUrl + '/products';

  list(): Observable<Product[]> {
    if (environment.useMocks) return of(MOCK_PRODUCTS);
    return this.http.get<Product[]>(this.base);
  }

  featured(): Observable<Product[]> {
    if (environment.useMocks) return of(getFeaturedProducts());
    return this.http.get<Product[]>(`${this.base}/featured`);
  }

  get(id: number): Observable<Product> {
    if (environment.useMocks) {
      const found = MOCK_PRODUCTS.find(p => p.id === id);
      return of(found as Product); // assume exists in mock
    }
    return this.http.get<Product>(`${this.base}/${id}`);
  }
}
