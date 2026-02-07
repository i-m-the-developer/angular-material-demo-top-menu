import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';

export interface LineChartData {
  label: string;
  value: number;
  date?: string;
}

@Component({
  selector: 'app-line-chart',
  standalone: true,
  imports: [],
  templateUrl: './line-chart.html',
  styleUrl: './line-chart.scss'
})
export class LineChart implements OnInit, OnChanges {
  @Input() data: LineChartData[] = [];
  @Input() title: string = '';
  @Input() width: number = 600;
  @Input() height: number = 300;
  @Input() color: string = '#2196F3';

  chartData: any[] = [];
  maxValue: number = 0;
  minValue: number = 0;
  padding = { top: 20, right: 20, bottom: 40, left: 50 };

  ngOnInit() {
    console.log('LineChart ngOnInit - data:', this.data);
    this.calculateChart();
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('LineChart ngOnChanges - changes:', changes);
    if (changes['data'] && changes['data'].currentValue) {
      console.log('LineChart - Data changed, recalculating');
      this.calculateChart();
    }
  }

  calculateChart() {
    console.log('LineChart calculateChart - data:', this.data);
    
    if (this.data.length === 0) {
      // Set default values to prevent errors
      this.maxValue = 100;
      this.minValue = 0;
      this.chartData = [];
      console.log('LineChart - No data, using defaults');
      return;
    }

    this.maxValue = Math.max(...this.data.map(d => d.value));
    this.minValue = Math.min(...this.data.map(d => d.value));
    
    console.log('LineChart - maxValue:', this.maxValue, 'minValue:', this.minValue);
    
    // Prevent division by zero
    if (this.maxValue === this.minValue) {
      this.maxValue = this.minValue + 1;
    }
    
    const chartWidth = this.width - this.padding.left - this.padding.right;
    const chartHeight = this.height - this.padding.top - this.padding.bottom;
    
    console.log('LineChart - chartWidth:', chartWidth, 'chartHeight:', chartHeight);
    
    // Ensure we have valid dimensions
    if (chartWidth <= 0 || chartHeight <= 0) {
      this.chartData = [];
      console.log('LineChart - Invalid dimensions');
      return;
    }
    
    this.chartData = this.data.map((point, index) => {
      const x = this.padding.left + (index / Math.max(1, this.data.length - 1)) * chartWidth;
      const y = this.padding.top + chartHeight - ((point.value - this.minValue) / (this.maxValue - this.minValue)) * chartHeight;
      
      return {
        ...point,
        x: isNaN(x) ? this.padding.left : x,
        y: isNaN(y) ? this.padding.top + chartHeight / 2 : y,
        normalizedValue: ((point.value - this.minValue) / (this.maxValue - this.minValue)) * 100
      };
    });
    
    console.log('LineChart - chartData:', this.chartData);
  }

  createPath(): string {
    if (this.chartData.length < 2) return '';
    
    const pathData = this.chartData.map((point, index) => {
      return `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`;
    }).join(' ');
    
    return pathData;
  }

  createAreaPath(): string {
    if (this.chartData.length < 2) return '';
    
    const chartHeight = this.height - this.padding.top - this.padding.bottom;
    const areaPath = [
      this.createPath(),
      `L ${this.chartData[this.chartData.length - 1].x} ${this.height - this.padding.bottom}`,
      `L ${this.chartData[0].x} ${this.height - this.padding.bottom}`,
      'Z'
    ].join(' ');
    
    return areaPath;
  }

  getGridLines(): number[] {
    const lines = [];
    
    // If we have no data, return default grid lines
    if (this.maxValue === 0 && this.minValue === 0) {
      return [0, 25, 50, 75, 100];
    }
    
    const step = (this.maxValue - this.minValue) / 5;
    for (let i = 0; i <= 5; i++) {
      const value = this.minValue + (step * i);
      lines.push(parseFloat(value.toFixed(2))); // Ensure unique values
    }
    return lines;
  }

  formatValue(value: number): string {
    if (value >= 1000) {
      return (value / 1000).toFixed(1) + 'k';
    }
    return value.toFixed(0);
  }

  getTooltipText(point: any): string {
    return `${point.label}: ${point.value}`;
  }
}
