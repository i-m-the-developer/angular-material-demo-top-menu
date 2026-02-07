import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';

export interface OrganizationData {
  orgCode: string;
  gpAmount: number;
  sales: number;
  margin: number;
  lineCount: number;
}

export interface DashboardSection {
  title: string;
  grossProfit: number;
  sales: number;
  margin: number;
  lineCount: number;
  organizationData?: OrganizationData[];
}

@Component({
  selector: 'app-ops-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule
  ],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './ops-dashboard.html',
  styleUrl: './ops-dashboard.scss'
})
export class OpsDashboard implements OnInit {
  dateForm: FormGroup;
  
  // Gauge chart instances
  currentGPChart: any;
  targetGPChart: any;
  
  // Expansion panel states - only invoicedShipped is expanded by default
  invoicedShippedExpanded = true;
  shippedNotInvoicedExpanded = false;
  openAllTotalExpanded = false;
  openOnHoldExpanded = false;
  openNotInBuildingExpanded = false;
  openHoldNotInBuildingExpanded = false;
  openGPByDestinationExpanded = false;
  
  // GP Target value
  gpTarget: number = 10000000;

  // Dashboard sections
  invoicedShipped: DashboardSection = {
    title: 'Invoiced / Shipped',
    grossProfit: 6669546.18,
    sales: 97176518.51,
    margin: 6.9,
    lineCount: 2566,
    organizationData: [
      { orgCode: 'PHA', gpAmount: 2135048.00, sales: 13440048.00, margin: 15.9, lineCount: 2 },
      { orgCode: 'PEA', gpAmount: 1746862.51, sales: 28101255.77, margin: 6.2, lineCount: 251 },
      { orgCode: 'CHA', gpAmount: 1511809.94, sales: 11753096.08, margin: 12.9, lineCount: 411 },
      { orgCode: 'SIN', gpAmount: 691321.48, sales: 3688246.27, margin: 18.7, lineCount: 1233 },
      { orgCode: 'OME', gpAmount: 552729.52, sales: 2979078.79, margin: 18.6, lineCount: 126 },
      { orgCode: 'ELP', gpAmount: 31302.23, sales: 626044.60, margin: 5.0, lineCount: 2 },
      { orgCode: 'VEN', gpAmount: 472.50, sales: 36588750.00, margin: 0.0, lineCount: 1 },
      { orgCode: 'SXO', gpAmount: 0.00, sales: 0.00, margin: 0.0, lineCount: 540 }
    ]
  };

  shippedNotInvoiced: DashboardSection = {
    title: 'Shipped Not Invoiced',
    grossProfit: 0.00,
    sales: 0.00,
    margin: 0,
    lineCount: 0,
    organizationData: [
      { orgCode: 'SHIP001', gpAmount: 15000.00, sales: 45000.00, margin: 33.3, lineCount: 12 },
      { orgCode: 'SHIP002', gpAmount: 8500.00, sales: 25500.00, margin: 33.3, lineCount: 8 },
      { orgCode: 'SHIP003', gpAmount: 3200.00, sales: 9600.00, margin: 33.3, lineCount: 15 },
      { orgCode: 'SHIP004', gpAmount: 500.00, sales: 1500.00, margin: 33.3, lineCount: 5 }
    ]
  };

  openAllTotal: DashboardSection = {
    title: 'Open All / Total',
    grossProfit: 18190.13,
    sales: 42701.74,
    margin: 42.6,
    lineCount: 97,
    organizationData: [
      { orgCode: 'ORD001', gpAmount: 5000.00, sales: 12000.00, margin: 41.7, lineCount: 25 },
      { orgCode: 'ORD002', gpAmount: 3500.00, sales: 8500.00, margin: 41.2, lineCount: 18 },
      { orgCode: 'ORD003', gpAmount: 2800.00, sales: 6500.00, margin: 43.1, lineCount: 22 },
      { orgCode: 'ORD004', gpAmount: 4200.00, sales: 9800.00, margin: 42.9, lineCount: 15 },
      { orgCode: 'ORD005', gpAmount: 2690.13, sales: 5901.74, margin: 45.6, lineCount: 17 }
    ]
  };

  openOnHold: DashboardSection = {
    title: 'Open On Hold',
    grossProfit: 701.25,
    sales: 2472.39,
    margin: 28.4,
    lineCount: 9,
    organizationData: [
      { orgCode: 'HOLD001', gpAmount: 300.00, sales: 1050.00, margin: 28.6, lineCount: 3 },
      { orgCode: 'HOLD002', gpAmount: 250.50, sales: 880.00, margin: 28.5, lineCount: 2 },
      { orgCode: 'HOLD003', gpAmount: 150.75, sales: 542.39, margin: 27.8, lineCount: 4 }
    ]
  };

  openNotInBuilding: DashboardSection = {
    title: 'Open Not In Building',
    grossProfit: 460.00,
    sales: 1840.00,
    margin: 25,
    lineCount: 6,
    organizationData: [
      { orgCode: 'OUT001', gpAmount: 200.00, sales: 800.00, margin: 25.0, lineCount: 2 },
      { orgCode: 'OUT002', gpAmount: 180.00, sales: 720.00, margin: 25.0, lineCount: 2 },
      { orgCode: 'OUT003', gpAmount: 80.00, sales: 320.00, margin: 25.0, lineCount: 2 }
    ]
  };

  openHoldNotInBuilding: DashboardSection = {
    title: 'Open Hold and Not In Building',
    grossProfit: 8.55,
    sales: 56.98,
    margin: 15,
    lineCount: 61,
    organizationData: [
      { orgCode: 'HOLDOUT001', gpAmount: 3.00, sales: 20.00, margin: 15.0, lineCount: 20 },
      { orgCode: 'HOLDOUT002', gpAmount: 2.50, sales: 16.67, margin: 15.0, lineCount: 18 },
      { orgCode: 'HOLDOUT003', gpAmount: 3.05, sales: 20.31, margin: 15.0, lineCount: 23 }
    ]
  };

  openGPByDestination: DashboardSection = {
    title: 'Open GP By Destination Inco Terms',
    grossProfit: 19359.93,
    sales: 47071.11,
    margin: 41.1,
    lineCount: 173,
    organizationData: [
      { orgCode: 'DEST001', gpAmount: 8000.00, sales: 19500.00, margin: 41.0, lineCount: 45 },
      { orgCode: 'DEST002', gpAmount: 6500.00, sales: 15800.00, margin: 41.1, lineCount: 38 },
      { orgCode: 'DEST003', gpAmount: 4859.93, sales: 11771.11, margin: 41.3, lineCount: 90 }
    ]
  };

  // Table data
  displayedColumns: string[] = ['orgCode', 'gpAmount', 'sales', 'margin', 'lineCount'];
  
  constructor(private formBuilder: FormBuilder) {
    this.dateForm = this.formBuilder.group({
      fiscalYear: ['2025'],
      fiscalPeriod: ['01']
    });
  }
  
  ngOnInit() {
    // Component initialization
    setTimeout(() => {
      this.initializeGaugeCharts();
    }, 100);
  }
  
  initializeGaugeCharts() {
    const currentGPPercentage = this.getGaugePercentage(this.invoicedShipped.grossProfit, this.gpTarget);
    
    // Initialize Current GP Gauge (fallback only)
    const currentCanvas = document.getElementById('currentGPChart') as HTMLCanvasElement;
    if (currentCanvas) {
      this.createFallbackGauge(currentCanvas, currentGPPercentage, 'Current GP', this.formatCurrency(this.invoicedShipped.grossProfit));
    }
    
    // Initialize Target GP Gauge (always 100% - fallback only)
    const targetCanvas = document.getElementById('targetGPChart') as HTMLCanvasElement;
    if (targetCanvas) {
      this.createFallbackGauge(targetCanvas, 100, 'Target', this.formatCurrency(this.gpTarget));
    }
  }
  
  createFallbackGauge(canvas: HTMLCanvasElement, percentage: number, title: string, valueText: string) {
    // Create a simple fallback gauge using canvas
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const centerX = 80;
    const centerY = 80;
    const radius = 60;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background arc
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, 2 * Math.PI, false);
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 12;
    ctx.stroke();
    
    // Draw colored arc based on percentage
    const startAngle = Math.PI;
    const endAngle = Math.PI + (percentage * Math.PI);
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, endAngle, false);
    ctx.strokeStyle = this.getGaugeColor(percentage);
    ctx.lineWidth = 12;
    ctx.stroke();
    
    // Draw needle
    const needleAngle = startAngle + (percentage * Math.PI);
    const needleLength = 40;
    const needleX = centerX + Math.cos(needleAngle) * needleLength;
    const needleY = centerY + Math.sin(needleAngle) * needleLength;
    
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(needleX, needleY);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
    
    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 5, 0, 2 * Math.PI, false);
    ctx.fillStyle = '#333';
    ctx.fill();
    
    // Draw text
    ctx.fillStyle = '#333';
    ctx.font = 'bold 10px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(valueText, centerX, centerY + 30);
    
    ctx.font = '8px Arial';
    ctx.fillStyle = '#666';
    ctx.fillText(percentage.toFixed(1) + '%', centerX, centerY + 45);
  }

  onSearch() {
    console.log('Searching with:', this.dateForm.value);
    // Implement search logic
  }

  onClear() {
    this.dateForm.reset({
      fiscalYear: '2025',
      fiscalPeriod: '02'
    });
  }

  onExportToExcel() {
    console.log('Exporting to Excel...');
    // Implement export logic
  }

  onSaveGPTarget() {
    console.log('GP Target saved:', this.gpTarget);
    // Implement save logic
  }

  // Gauge calculation methods
  getGaugePercentage(current: number, target: number): number {
    if (target === 0) return 0;
    const percentage = (current / target) * 100;
    return Math.min(percentage, 100); // Cap at 100%
  }
  
  getGaugeColor(percentage: number): string {
    if (percentage >= 80) return '#4CAF50'; // Green
    if (percentage >= 60) return '#FF9800'; // Orange
    if (percentage >= 40) return '#FF5722'; // Deep Orange
    return '#F44336'; // Red
  }
  
  // Formatting methods
  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }
  
  formatNumber(value: number): string {
    return new Intl.NumberFormat('en-US').format(value);
  }
}
