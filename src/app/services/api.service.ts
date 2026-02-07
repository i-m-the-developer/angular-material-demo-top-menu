import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

export interface Inventory {
  id: number;
  name: string;
  category: string;
  quantity: number;
  price: number;
  status: string;
}

export interface Sale {
  id: number;
  customerId: number;
  customerName: string;
  items: string[];
  total: number;
  date: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'api';

  constructor(private http: HttpClient) { }

  // Users API
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users`);
  }

  getUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users/${id}`);
  }

  createUser(user: Omit<User, 'id'>): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/users`, user);
  }

  updateUser(id: number, user: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/users/${id}`, user);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/users/${id}`);
  }

  // Inventory API
  getInventory(): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(`${this.apiUrl}/inventory`);
  }

  getInventoryItem(id: number): Observable<Inventory> {
    return this.http.get<Inventory>(`${this.apiUrl}/inventory/${id}`);
  }

  createInventoryItem(item: Omit<Inventory, 'id'>): Observable<Inventory> {
    return this.http.post<Inventory>(`${this.apiUrl}/inventory`, item);
  }

  updateInventoryItem(id: number, item: Partial<Inventory>): Observable<Inventory> {
    return this.http.put<Inventory>(`${this.apiUrl}/inventory/${id}`, item);
  }

  deleteInventoryItem(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/inventory/${id}`);
  }

  // Sales API
  getSales(): Observable<Sale[]> {
    return this.http.get<Sale[]>(`${this.apiUrl}/sales`);
  }

  getSale(id: number): Observable<Sale> {
    return this.http.get<Sale>(`${this.apiUrl}/sales/${id}`);
  }

  createSale(sale: Omit<Sale, 'id'>): Observable<Sale> {
    return this.http.post<Sale>(`${this.apiUrl}/sales`, sale);
  }

  updateSale(id: number, sale: Partial<Sale>): Observable<Sale> {
    return this.http.put<Sale>(`${this.apiUrl}/sales/${id}`, sale);
  }

  deleteSale(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/sales/${id}`);
  }
}
