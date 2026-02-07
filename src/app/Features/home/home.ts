import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { OrderDetailsDialog, OrderData } from './order-details-dialog/order-details-dialog';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    MatCardModule,
    MatGridListModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatProgressSpinnerModule,
    MatTabsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  constructor(private dialog: MatDialog) { }

  // Dashboard stats
  totalSales = 125430;
  totalOrders = 1847;
  totalUsers = 523;
  totalInventory = 1247;
  
  // Sales data for charts
  salesData = [
    { month: 'Jan', sales: 12000, orders: 145 },
    { month: 'Feb', sales: 15000, orders: 167 },
    { month: 'Mar', sales: 18000, orders: 189 },
    { month: 'Apr', sales: 14000, orders: 156 },
    { month: 'May', sales: 22000, orders: 234 },
    { month: 'Jun', sales: 19000, orders: 201 }
  ];
  
  // Recent orders table data
  recentOrdersColumns: string[] = ['id', 'customer', 'items', 'total', 'status', 'date'];
  recentOrdersData = [
    { id: '#ORD-001', customer: 'John Doe', items: 3, total: 299.99, status: 'completed', date: '2024-06-15' },
    { id: '#ORD-002', customer: 'Jane Smith', items: 2, total: 199.99, status: 'processing', date: '2024-06-15' },
    { id: '#ORD-003', customer: 'Bob Johnson', items: 5, total: 599.99, status: 'shipped', date: '2024-06-14' },
    { id: '#ORD-004', customer: 'Alice Brown', items: 1, total: 89.99, status: 'completed', date: '2024-06-14' },
    { id: '#ORD-005', customer: 'Charlie Wilson', items: 4, total: 349.99, status: 'pending', date: '2024-06-13' }
  ];
  
  // Top products data
  topProductsColumns: string[] = ['name', 'category', 'sold', 'revenue', 'stock'];
  topProductsData = [
    { name: 'Laptop Pro', category: 'Electronics', sold: 145, revenue: 144555, stock: 25 },
    { name: 'Office Chair', category: 'Furniture', sold: 89, revenue: 17791, stock: 15 },
    { name: 'Desk Lamp', category: 'Lighting', sold: 234, revenue: 11697, stock: 0 },
    { name: 'Monitor 4K', category: 'Electronics', sold: 67, revenue: 20099, stock: 30 },
    { name: 'Keyboard Pro', category: 'Electronics', sold: 156, revenue: 12484, stock: 50 }
  ];
  
  // User activity data
  userActivityData = [
    { day: 'Mon', activeUsers: 120, newUsers: 12 },
    { day: 'Tue', activeUsers: 145, newUsers: 18 },
    { day: 'Wed', activeUsers: 167, newUsers: 15 },
    { day: 'Thu', activeUsers: 189, newUsers: 22 },
    { day: 'Fri', activeUsers: 234, newUsers: 28 },
    { day: 'Sat', activeUsers: 198, newUsers: 20 },
    { day: 'Sun', activeUsers: 156, newUsers: 14 }
  ];
  
  // Helper methods for dashboard
  getPercentageChange(current: number, previous: number): number {
    return Math.round(((current - previous) / previous) * 100);
  }
  
  getStatusColor(status: string): string {
    switch(status) {
      case 'completed': return '#4caf50';
      case 'processing': return '#ff9800';
      case 'shipped': return '#2196f3';
      case 'pending': return '#9e9e9e';
      default: return '#757575';
    }
  }
  
  getStockStatus(stock: number): { color: string, icon: string } {
    if (stock === 0) return { color: '#f44336', icon: 'error' };
    if (stock < 10) return { color: '#ff9800', icon: 'warning' };
    return { color: '#4caf50', icon: 'check_circle' };
  }

  // Order details dialog methods
  onOrderClick(order: OrderData): void {
    console.log('Order clicked:', order);
    this.dialog.open(OrderDetailsDialog, {
      width: '800px',
      maxWidth: '1000px',
      data: { order },
      panelClass: 'order-details-dialog-container'
    });
  }

  // Export to Excel methods
  exportToExcel(type: 'orders' | 'products'): void {
    console.log(`Exporting ${type} to Excel...`);
    
    if (type === 'orders') {
      this.exportOrdersToExcel();
    } else if (type === 'products') {
      this.exportProductsToExcel();
    }
  }

  private exportOrdersToExcel(): void {
    const data = this.recentOrdersData.map(order => ({
      'Order ID': order.id,
      'Customer': order.customer,
      'Items': order.items,
      'Total': order.total,
      'Status': order.status,
      'Date': order.date
    }));

    this.downloadExcelFile(data, 'Recent Orders');
  }

  private exportProductsToExcel(): void {
    const data = this.topProductsData.map(product => ({
      'Product Name': product.name,
      'Category': product.category,
      'Sold': product.sold,
      'Revenue': product.revenue,
      'Stock': product.stock
    }));

    this.downloadExcelFile(data, 'Top Products');
  }

  private downloadExcelFile(data: any[], filename: string): void {
    // Create CSV content
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => row[header]).join(','))
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
  }
}
