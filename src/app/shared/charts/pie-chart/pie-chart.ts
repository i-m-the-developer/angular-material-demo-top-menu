import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';

export interface ChartData {
  label: string;
  value: number;
  color?: string;
}

@Component({
  selector: 'app-pie-chart',
  standalone: true,
  imports: [],
  templateUrl: './pie-chart.html',
  styleUrl: './pie-chart.scss'
})
export class PieChart implements OnInit, OnChanges {
  @Input() data: ChartData[] = [];
  @Input() title: string = '';
  @Input() width: number = 300;
  @Input() height: number = 300;

  totalValue: number = 0;
  segments: any[] = [];
  centerRadius: number = 0;

  ngOnInit() {
    console.log('PieChart ngOnInit - data:', this.data);
    this.calculateChart();
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('PieChart ngOnChanges - changes:', changes);
    if (changes['data'] && changes['data'].currentValue) {
      console.log('PieChart - Data changed, recalculating');
      this.calculateChart();
    }
  }

  calculateChart() {
    this.totalValue = this.data.reduce((sum, item) => sum + item.value, 0);
    this.centerRadius = Math.min(this.width, this.height) / 4;
    
    this.segments = this.data.map((item, index) => {
      const percentage = (item.value / this.totalValue) * 100;
      const startAngle = this.data.slice(0, index).reduce((sum, prev) => sum + (prev.value / this.totalValue) * 360, 0);
      const endAngle = startAngle + (item.value / this.totalValue) * 360;
      
      return {
        ...item,
        percentage,
        startAngle,
        endAngle,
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

  createPath(segment: any): string {
    const centerX = this.width / 2;
    const centerY = this.height / 2;
    const radius = Math.min(this.width, this.height) / 2 - 20;
    
    const startAngleRad = (segment.startAngle - 90) * Math.PI / 180;
    const endAngleRad = (segment.endAngle - 90) * Math.PI / 180;
    
    const x1 = centerX + radius * Math.cos(startAngleRad);
    const y1 = centerY + radius * Math.sin(startAngleRad);
    const x2 = centerX + radius * Math.cos(endAngleRad);
    const y2 = centerY + radius * Math.sin(endAngleRad);
    
    const largeArcFlag = segment.endAngle - segment.startAngle > 180 ? 1 : 0;
    
    return `
      M ${centerX} ${centerY}
      L ${x1} ${y1}
      A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}
      Z
    `;
  }

  getTooltipText(segment: any): string {
    return `${segment.label}: ${segment.value} (${segment.percentage.toFixed(1)}%)`;
  }
}
