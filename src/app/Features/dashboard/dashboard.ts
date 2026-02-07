import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { PieChart } from '../../shared/charts/pie-chart/pie-chart';
import { LineChart } from '../../shared/charts/line-chart/line-chart';
import { BarChart } from '../../shared/charts/bar-chart/bar-chart';
import { ApiService, Inventory, Sale, User } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    MatCardModule,
    MatGridListModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    PieChart,
    LineChart,
    BarChart
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  dateRangeForm: FormGroup;
  
  // Pie chart data - Inventory by category
  inventoryPieData: any[] = [];
  
  // Line chart data - Sales over time
  salesLineData: any[] = [];
  
  // Bar chart data - Top products by sales
  topProductsBarData: any[] = [];
  
  // Stats
  totalInventory: number = 0;
  totalSales: number = 0;
  totalUsers: number = 0;
  totalOrders: number = 0;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {
    this.dateRangeForm = this.fb.group({
      startDate: [''],
      endDate: [''],
      category: ['all']
    });
  }

  ngOnInit() {
    this.loadDashboardData();
    this.setupFormListeners();
  }

  setupFormListeners() {
    this.dateRangeForm.valueChanges.subscribe(() => {
      this.refreshData();
    });
  }

  loadDashboardData() {
    // Load inventory data for pie chart
    this.apiService.getInventory().subscribe(inventory => {
      this.totalInventory = inventory.length;
      this.processInventoryData(inventory);
      this.cdr.detectChanges(); // Force change detection
    });

    // Load sales data for line chart
    this.apiService.getSales().subscribe(sales => {
      this.totalSales = sales.length;
      this.processSalesData(sales);
      this.cdr.detectChanges(); // Force change detection
    });

    // Load user data
    this.apiService.getUsers().subscribe(users => {
      this.totalUsers = users.length;
      this.cdr.detectChanges(); // Force change detection
    });

    // Generate mock top products data
    this.generateTopProductsData();
  }

  processInventoryData(inventory: Inventory[]) {
    const categoryMap = new Map<string, number>();
    
    inventory.forEach(item => {
      const current = categoryMap.get(item.category) || 0;
      categoryMap.set(item.category, current + item.quantity);
    });

    this.inventoryPieData = Array.from(categoryMap.entries()).map(([category, quantity]) => ({
      label: category,
      value: quantity,
      color: this.getCategoryColor(category)
    }));

    // Ensure we have at least some data for the chart
    if (this.inventoryPieData.length === 0) {
      this.inventoryPieData = [
        { label: 'Electronics', value: 45, color: '#2196F3' },
        { label: 'Furniture', value: 32, color: '#4CAF50' },
        { label: 'Lighting', value: 28, color: '#FF9800' },
        { label: 'Supplies', value: 15, color: '#9C27B0' }
      ];
    }

    console.log('Inventory Pie Data:', this.inventoryPieData);
  }

  processSalesData(sales: Sale[]) {
    // Group sales by date and calculate totals
    const salesByDate = new Map<string, number>();
    
    sales.forEach(sale => {
      const current = salesByDate.get(sale.date) || 0;
      salesByDate.set(sale.date, current + sale.total);
    });

    // Sort by date and take last 7 days
    const sortedDates = Array.from(salesByDate.keys()).sort();
    const last7Days = sortedDates.slice(-7);

    // Generate mock data if no sales data or if data is insufficient
    if (last7Days.length === 0) {
      const mockData = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        mockData.push({
          label: this.formatDate(date.toISOString()),
          value: Math.floor(Math.random() * 1000) + 500
        });
      }
      this.salesLineData = mockData;
    } else {
      this.salesLineData = last7Days.map(date => ({
        label: this.formatDate(date),
        value: salesByDate.get(date) || 0
      }));
    }

    // Ensure we have at least some data for the chart
    if (this.salesLineData.length === 0) {
      this.salesLineData = [
        { label: 'Day 1', value: 800 },
        { label: 'Day 2', value: 1200 },
        { label: 'Day 3', value: 900 },
        { label: 'Day 4', value: 1500 },
        { label: 'Day 5', value: 1100 },
        { label: 'Day 6', value: 1300 },
        { label: 'Day 7', value: 1000 }
      ];
    }

    console.log('Sales Line Data:', this.salesLineData);
    this.totalOrders = sales.length;
  }

  generateTopProductsData() {
    // Mock data for top products
    this.topProductsBarData = [
      { label: 'Laptop', value: 45, color: '#2196F3' },
      { label: 'Monitor', value: 38, color: '#4CAF50' },
      { label: 'Keyboard', value: 32, color: '#FF9800' },
      { label: 'Mouse', value: 28, color: '#F44336' },
      { label: 'Chair', value: 22, color: '#9C27B0' },
      { label: 'Desk', value: 18, color: '#00BCD4' }
    ];
  }

  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      'Electronics': '#2196F3',
      'Furniture': '#4CAF50',
      'Lighting': '#FF9800',
      'Supplies': '#9C27B0'
    };
    return colors[category] || '#607D8B';
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  refreshData() {
    this.loadDashboardData();
  }

  exportChart(chartType: string) {
    console.log(`Exporting ${chartType} chart...`);
  }

  getStatChange(stat: string): number {
    // Mock percentage changes
    const changes: { [key: string]: number } = {
      'inventory': 12.5,
      'sales': 8.2,
      'users': 15.3,
      'orders': -2.1
    };
    return changes[stat] || 0;
  }

  getStatIcon(stat: string): string {
    const icons: { [key: string]: string } = {
      'inventory': 'inventory_2',
      'sales': 'trending_up',
      'users': 'people',
      'orders': 'shopping_cart'
    };
    return icons[stat] || 'info';
  }
}
