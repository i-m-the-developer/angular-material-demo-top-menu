import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';

export interface BarChartData {
  label: string;
  value: number;
  color?: string;
}

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [],
  templateUrl: './bar-chart.html',
  styleUrl: './bar-chart.scss'
})
export class BarChart implements OnInit, OnChanges {
  @Input() data: BarChartData[] = [];
  @Input() title: string = '';
  @Input() width: number = 600;
  @Input() height: number = 300;
  @Input() orientation: 'vertical' | 'horizontal' = 'vertical';

  chartData: any[] = [];
  maxValue: number = 0;
  padding = { top: 20, right: 20, bottom: 60, left: 50 };

  ngOnInit() {
    this.calculateChart();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['data']) {
      this.calculateChart();
    }
  }

  calculateChart() {
    if (this.data.length === 0) return;

    this.maxValue = Math.max(...this.data.map(d => d.value));
    
    if (this.orientation === 'vertical') {
      this.calculateVerticalChart();
    } else {
      this.calculateHorizontalChart();
    }
  }

  calculateVerticalChart() {
    const chartWidth = this.width - this.padding.left - this.padding.right;
    const chartHeight = this.height - this.padding.top - this.padding.bottom;
    const barWidth = chartWidth / this.data.length * 0.8;
    const barSpacing = chartWidth / this.data.length * 0.2;
    
    this.chartData = this.data.map((item, index) => {
      const x = this.padding.left + (index * (barWidth + barSpacing)) + barSpacing / 2;
      const barHeight = (item.value / this.maxValue) * chartHeight;
      const y = this.padding.top + chartHeight - barHeight;
      
      return {
        ...item,
        x,
        y,
        width: barWidth,
        height: barHeight,
        color: item.color || this.getDefaultColor(index)
      };
    });
  }

  calculateHorizontalChart() {
    const chartWidth = this.width - this.padding.left - this.padding.right;
    const chartHeight = this.height - this.padding.top - this.padding.bottom;
    const barHeight = chartHeight / this.data.length * 0.8;
    const barSpacing = chartHeight / this.data.length * 0.2;
    
    this.chartData = this.data.map((item, index) => {
      const y = this.padding.top + (index * (barHeight + barSpacing)) + barSpacing / 2;
      const barWidth = (item.value / this.maxValue) * chartWidth;
      const x = this.padding.left;
      
      return {
        ...item,
        x,
        y,
        width: barWidth,
        height: barHeight,
        color: item.color || this.getDefaultColor(index)
      };
    });
  }

  getDefaultColor(index: number): string {
    const colors = [
      '#2196F3', '#4CAF50', '#FF9800', '#F44336', '#9C27B0',
      '#00BCD4', '#8BC34A', '#FFC107', '#795548', '#607D8B'
    ];
    return colors[index % colors.length];
  }

  formatValue(value: number): string {
    if (value >= 1000) {
      return (value / 1000).toFixed(1) + 'k';
    }
    return value.toFixed(0);
  }

  getTooltipText(bar: any): string {
    return `${bar.label}: ${bar.value}`;
  }
}
