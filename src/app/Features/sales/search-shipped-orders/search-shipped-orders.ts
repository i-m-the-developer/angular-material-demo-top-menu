import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-search-shipped-orders',
  imports: [
    CommonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,
    MatIconModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './search-shipped-orders.html',
  styleUrl: './search-shipped-orders.scss'
})
export class SearchShippedOrders {
  searchForm: FormGroup;
  displayedColumns: string[] = ['id', 'customerName', 'items', 'total', 'date', 'status'];
  dataSource = [
    { id: 1, customerName: 'John Doe', items: 'Laptop, Mouse', total: 1079.98, date: '2024-01-15', status: 'shipped' },
    { id: 3, customerName: 'Bob Johnson', items: 'Monitor, Keyboard', total: 379.98, date: '2024-01-17', status: 'shipped' }
  ];

  constructor(private fb: FormBuilder) {
    this.searchForm = this.fb.group({
      searchTerm: [''],
      dateFrom: [''],
      dateTo: ['']
    });
  }

  onSearch(): void {
    console.log('Searching shipped orders...', this.searchForm.value);
  }

  onReset(): void {
    this.searchForm.reset();
  }

  // Export to Excel method
  exportToExcel(): void {
    console.log('Exporting shipped orders to Excel...');
    
    const data = this.dataSource.map(order => ({
      'Order ID': order.id,
      'Customer Name': order.customerName,
      'Items': order.items,
      'Total': order.total,
      'Date': order.date,
      'Status': order.status
    }));

    this.downloadExcelFile(data, 'Shipped Orders');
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
