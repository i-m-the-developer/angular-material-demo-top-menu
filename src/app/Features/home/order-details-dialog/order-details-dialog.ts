import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';

export interface OrderData {
  id: string;
  customer: string;
  items: number;
  total: number;
  status: string;
  date: string;
  customerEmail?: string;
  customerPhone?: string;
  shippingAddress?: string;
  billingAddress?: string;
  paymentMethod?: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
  orderNotes?: string;
}

@Component({
  selector: 'app-order-details-dialog',
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatChipsModule,
    MatProgressBarModule,
    MatCardModule,
    MatDividerModule,
    MatToolbarModule
  ],
  templateUrl: './order-details-dialog.html',
  styleUrl: './order-details-dialog.scss'
})
export class OrderDetailsDialog {
  constructor(
    private dialogRef: MatDialogRef<OrderDetailsDialog>,
    @Inject(MAT_DIALOG_DATA) public data: { order: OrderData },
    private snackBar: MatSnackBar
  ) {
    this.order = this.data.order;
  }

  order: OrderData;

  // Mock additional order details
  get orderDetails() {
    return {
      ...this.order,
      customerEmail: 'john.doe@example.com',
      customerPhone: '+1 (555) 123-4567',
      shippingAddress: '123 Main St, Apt 4B, New York, NY 10001',
      billingAddress: '123 Main St, Apt 4B, New York, NY 10001',
      paymentMethod: 'Credit Card',
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '2024-06-20',
      orderNotes: 'Customer requested expedited shipping for urgent items.',
      items: [
        {
          name: 'Laptop Pro',
          sku: 'LP-001',
          quantity: 1,
          price: 1299.99,
          image: 'laptop.jpg'
        },
        {
          name: 'Wireless Mouse',
          sku: 'WM-002',
          quantity: 2,
          price: 29.99,
          image: 'mouse.jpg'
        },
        {
          name: 'USB-C Hub',
          order: 'USB-003',
          quantity: 1,
          price: 19.99,
          image: 'hub.jpg'
        }
      ]
    };
  }

  onClose(): void {
    this.dialogRef.close();
  }

  onMarkAsShipped(): void {
    this.order.status = 'shipped';
    this.snackBar.open('Order marked as shipped', 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top'
    });
  }

  onMarkAsDelivered(): void {
    this.order.status = 'delivered';
    this.snackBar.open('Order marked as delivered', 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top'
    });
  }

  onPrintOrder(): void {
    this.snackBar.open('Printing order details...', 'Close', {
      duration: 2000,
      horizontalPosition: 'center',
      verticalPosition: 'top'
    });
    // In a real app, you would implement actual print functionality here
  }

  onSendEmail(): void {
    this.snackBar.open('Sending order confirmation email...', 'Close', {
      duration: 2000,
      horizontalPosition: 'center',
      verticalPosition: 'top'
    });
    // In a real app, you would implement actual email functionality here
  }

  getStatusColor(status: string): string {
    switch(status) {
      case 'completed': return '#4caf50';
      case 'processing': return '#ff9800';
      case 'shipped': return '#2196f3';
      case 'pending': return '#9e9e9e';
      case 'delivered': return '#4caf50';
      default: return '#757575';
    }
  }

  getProgressPercentage(status: string): number {
    switch(status) {
      case 'pending': return 0;
      case 'processing': return 25;
      case 'shipped': return 75;
      case 'delivered': return 100;
      case 'completed': return 100;
      default: return 0;
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  calculateSubtotal(): number {
    return this.orderDetails.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  calculateTax(): number {
    return this.calculateSubtotal() * 0.08; // 8% tax
  }

  calculateTotal(): number {
    return this.calculateSubtotal() + this.calculateTax();
  }
}
