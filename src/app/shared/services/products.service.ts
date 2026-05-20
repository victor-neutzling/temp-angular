import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../interfaces/product.interface';
import { ProductPayload } from '../interfaces/payload-product.interface';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  httpClient = inject(HttpClient);

  getAll() {
    return this.httpClient.get<Product[]>('/api/products');
  }

  get(productId: string) {
    return this.httpClient.get<Product>(`/api/products/${productId}`);
  }

  post(payload: ProductPayload) {
    return this.httpClient.post<Product>('/api/products', payload);
  }

  put(productId: string, payload: ProductPayload) {
    return this.httpClient.put<Product>(`/api/products/${productId}`, payload);
  }
}
