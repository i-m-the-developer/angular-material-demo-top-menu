import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    return {
      users: [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', status: 'active' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'active' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user', status: 'inactive' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'manager', status: 'active' },
        { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'user', status: 'active' },
        { id: 6, name: 'Diana Martinez', email: 'diana@example.com', role: 'user', status: 'active' },
        { id: 7, name: 'Edward Davis', email: 'edward@example.com', role: 'manager', status: 'inactive' },
        { id: 8, name: 'Fiona Garcia', email: 'fiona@example.com', role: 'user', status: 'active' },
        { id: 9, name: 'George Miller', email: 'george@example.com', role: 'admin', status: 'active' },
        { id: 10, name: 'Hannah Lee', email: 'hannah@example.com', role: 'user', status: 'active' },
        { id: 11, name: 'Ian Thompson', email: 'ian@example.com', role: 'user', status: 'inactive' },
        { id: 12, name: 'Julia White', email: 'julia@example.com', role: 'manager', status: 'active' },
        { id: 13, name: 'Kevin Harris', email: 'kevin@example.com', role: 'user', status: 'active' },
        { id: 14, name: 'Laura Clark', email: 'laura@example.com', role: 'user', status: 'active' },
        { id: 15, name: 'Michael Lewis', email: 'michael@example.com', role: 'admin', status: 'inactive' },
        { id: 16, name: 'Nancy Walker', email: 'nancy@example.com', role: 'user', status: 'active' },
        { id: 17, name: 'Oliver Hall', email: 'oliver@example.com', role: 'manager', status: 'active' },
        { id: 18, name: 'Patricia Allen', email: 'patricia@example.com', role: 'user', status: 'active' },
        { id: 19, name: 'Quentin Young', email: 'quentin@example.com', role: 'user', status: 'inactive' },
        { id: 20, name: 'Rachel King', email: 'rachel@example.com', role: 'admin', status: 'active' }
      ],
      inventory: [
        { id: 1, name: 'Laptop', category: 'Electronics', quantity: 25, price: 999.99, status: 'in-stock' },
        { id: 2, name: 'Office Chair', category: 'Furniture', quantity: 15, price: 199.99, status: 'in-stock' },
        { id: 3, name: 'Desk Lamp', category: 'Lighting', quantity: 0, price: 49.99, status: 'out-of-stock' },
        { id: 4, name: 'Monitor', category: 'Electronics', quantity: 30, price: 299.99, status: 'in-stock' },
        { id: 5, name: 'Keyboard', category: 'Electronics', quantity: 50, price: 79.99, status: 'in-stock' },
        { id: 6, name: 'Mouse', category: 'Electronics', quantity: 75, price: 29.99, status: 'in-stock' },
        { id: 7, name: 'Webcam', category: 'Electronics', quantity: 20, price: 89.99, status: 'in-stock' },
        { id: 8, name: 'Headphones', category: 'Electronics', quantity: 35, price: 149.99, status: 'in-stock' },
        { id: 9, name: 'Desk', category: 'Furniture', quantity: 10, price: 499.99, status: 'in-stock' },
        { id: 10, name: 'Bookshelf', category: 'Furniture', quantity: 8, price: 249.99, status: 'out-of-stock' },
        { id: 11, name: 'Printer', category: 'Electronics', quantity: 12, price: 399.99, status: 'in-stock' },
        { id: 12, name: 'Scanner', category: 'Electronics', quantity: 5, price: 299.99, status: 'in-stock' },
        { id: 13, name: 'Paper', category: 'Supplies', quantity: 100, price: 9.99, status: 'in-stock' },
        { id: 14, name: 'Pens', category: 'Supplies', quantity: 200, price: 1.99, status: 'in-stock' },
        { id: 15, name: 'Notebooks', category: 'Supplies', quantity: 50, price: 4.99, status: 'in-stock' },
        { id: 16, name: 'Tablet', category: 'Electronics', quantity: 18, price: 699.99, status: 'in-stock' },
        { id: 17, name: 'Phone', category: 'Electronics', quantity: 22, price: 899.99, status: 'in-stock' },
        { id: 18, name: 'Cabinet', category: 'Furniture', quantity: 6, price: 349.99, status: 'out-of-stock' },
        { id: 19, name: 'Stapler', category: 'Supplies', quantity: 30, price: 12.99, status: 'in-stock' },
        { id: 20, name: 'Calculator', category: 'Electronics', quantity: 25, price: 19.99, status: 'in-stock' }
      ],
      sales: [
        { id: 1, customerId: 1, customerName: 'John Doe', items: ['Laptop', 'Mouse'], total: 1079.98, date: '2024-01-15', status: 'completed' },
        { id: 2, customerId: 2, customerName: 'Jane Smith', items: ['Office Chair'], total: 199.99, date: '2024-01-16', status: 'pending' },
        { id: 3, customerId: 3, customerName: 'Bob Johnson', items: ['Monitor', 'Keyboard'], total: 379.98, date: '2024-01-17', status: 'completed' },
        { id: 4, customerId: 4, customerName: 'Alice Brown', items: ['Desk Lamp'], total: 49.99, date: '2024-01-18', status: 'shipped' },
        { id: 5, customerId: 5, customerName: 'Charlie Wilson', items: ['Laptop', 'Monitor'], total: 1299.98, date: '2024-01-19', status: 'processing' },
        { id: 6, customerId: 6, customerName: 'Diana Martinez', items: ['Webcam', 'Headphones'], total: 239.98, date: '2024-01-20', status: 'completed' },
        { id: 7, customerId: 7, customerName: 'Edward Davis', items: ['Desk', 'Chair'], total: 699.98, date: '2024-01-21', status: 'shipped' },
        { id: 8, customerId: 8, customerName: 'Fiona Garcia', items: ['Printer'], total: 399.99, date: '2024-01-22', status: 'pending' },
        { id: 9, customerId: 9, customerName: 'George Miller', items: ['Scanner', 'Paper'], total: 309.98, date: '2024-01-23', status: 'completed' },
        { id: 10, customerId: 10, customerName: 'Hannah Lee', items: ['Tablet'], total: 699.99, date: '2024-01-24', status: 'processing' },
        { id: 11, customerId: 11, customerName: 'Ian Thompson', items: ['Phone', 'Case'], total: 949.99, date: '2024-01-25', status: 'completed' },
        { id: 12, customerId: 12, customerName: 'Julia White', items: ['Bookshelf'], total: 249.99, date: '2024-01-26', status: 'shipped' },
        { id: 13, customerId: 13, customerName: 'Kevin Harris', items: ['Cabinet'], total: 349.99, date: '2024-01-27', status: 'pending' },
        { id: 14, customerId: 14, customerName: 'Laura Clark', items: ['Pens', 'Notebooks'], total: 6.98, date: '2024-01-28', status: 'completed' },
        { id: 15, customerId: 15, customerName: 'Michael Lewis', items: ['Stapler', 'Calculator'], total: 32.98, date: '2024-01-29', status: 'processing' },
        { id: 16, customerId: 16, customerName: 'Nancy Walker', items: ['Laptop', 'Bag'], total: 1049.99, date: '2024-01-30', status: 'completed' },
        { id: 17, customerId: 17, customerName: 'Oliver Hall', items: ['Keyboard', 'Mouse'], total: 109.98, date: '2024-01-31', status: 'shipped' },
        { id: 18, customerId: 18, customerName: 'Patricia Allen', items: ['Monitor'], total: 299.99, date: '2024-02-01', status: 'pending' },
        { id: 19, customerId: 19, customerName: 'Quentin Young', items: ['Desk Lamp', 'Bulb'], total: 59.98, date: '2024-02-02', status: 'completed' },
        { id: 20, customerId: 20, customerName: 'Rachel King', items: ['Printer', 'Ink'], total: 459.99, date: '2024-02-03', status: 'processing' }
      ]
    };
  }
}
