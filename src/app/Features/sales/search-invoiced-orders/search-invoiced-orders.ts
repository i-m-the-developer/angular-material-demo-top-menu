import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-search-invoiced-orders',
  imports: [
    CommonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './search-invoiced-orders.html',
  styleUrl: './search-invoiced-orders.scss'
})
export class SearchInvoicedOrders {
  searchForm: FormGroup;
  displayedColumns: string[] = ['id', 'customerName', 'items', 'total', 'date', 'invoiceNumber'];
  dataSource = [
    { id: 2, customerName: 'Jane Smith', items: 'Office Chair', total: 199.99, date: '2024-01-16', invoiceNumber: 'INV-2024-002' },
    { id: 4, customerName: 'Alice Brown', items: 'Desk Lamp', total: 49.99, date: '2024-01-18', invoiceNumber: 'INV-2024-004' }
  ];

  constructor(private fb: FormBuilder) {
    this.searchForm = this.fb.group({
      searchTerm: [''],
      invoiceNumber: [''],
      dateFrom: [''],
      dateTo: ['']
    });
  }

  onSearch(): void {
    console.log('Searching invoiced orders...', this.searchForm.value);
  }

  onReset(): void {
    this.searchForm.reset();
  }

  // Export to Excel method
  exportToExcel(): void {
    console.log('Exporting invoiced orders to Excel...');
    
    const data = this.dataSource.map(order => ({
      'Order ID': order.id,
      'Customer Name': order.customerName,
      'Items': order.items,
      'Total': order.total,
      'Date': order.date,
      'Invoice Number': order.invoiceNumber
    }));

    this.downloadExcelFile(data, 'Invoiced Orders');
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
