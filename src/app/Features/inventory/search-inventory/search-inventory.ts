import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { SelectionModel } from '@angular/cdk/collections';
import { ApiService, Inventory } from '../../../services/api.service';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

export interface InventoryItem extends Inventory {
  selected?: boolean;
  // Additional properties for extended columns
  sku?: string;
  supplier?: string;
  brand?: string;
  weight?: number;
  dimensions?: string;
  warehouse?: string;
  location?: string;
  lastStocked?: string;
  reorderLevel?: number;
  minStock?: number;
  maxStock?: number;
  leadTime?: string;
  costPrice?: number;
  sellingPrice?: number;
  profit?: number;
  margin?: number;
  barcode?: string;
  description?: string;
  notes?: string;
  tags?: string;
  createdDate?: string;
  updatedDate?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface ColumnConfig {
  id: string;
  label: string;
  visible: boolean;
  order: number;
}

@Component({
  selector: 'app-search-inventory',
  imports: [
    CommonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatSelectModule,
    MatPaginatorModule,
    MatSortModule,
    MatCheckboxModule,
    MatTooltipModule,
    MatMenuModule,
    MatSnackBarModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './search-inventory.html',
  styleUrl: './search-inventory.scss'
})
export class SearchInventory implements OnInit, AfterViewInit {
  searchForm: FormGroup;
  displayedColumns: string[] = ['select', 'id', 'name', 'category', 'quantity', 'price', 'status', 'actions'];
  dataSource: MatTableDataSource<InventoryItem> = new MatTableDataSource<InventoryItem>();
  selection = new SelectionModel<InventoryItem>(true, []);
  originalData: InventoryItem[] = [];
  
  // Column selector properties
  allColumns: ColumnConfig[] = [
    { id: 'select', label: 'Select', visible: true, order: 1 },
    { id: 'id', label: 'ID', visible: true, order: 2 },
    { id: 'name', label: 'Product Name', visible: true, order: 3 },
    { id: 'category', label: 'Category', visible: true, order: 4 },
    { id: 'sku', label: 'SKU', visible: true, order: 5 },
    { id: 'quantity', label: 'Stock', visible: true, order: 6 },
    { id: 'price', label: 'Price', visible: true, order: 7 },
    { id: 'status', label: 'Status', visible: true, order: 8 },
    { id: 'supplier', label: 'Supplier', visible: true, order: 9 },
    { id: 'brand', label: 'Brand', visible: true, order: 10 },
    { id: 'weight', label: 'Weight', visible: false, order: 11 },
    { id: 'dimensions', label: 'Dimensions', visible: false, order: 12 },
    { id: 'warehouse', label: 'Warehouse', visible: false, order: 13 },
    { id: 'location', label: 'Location', visible: false, order: 14 },
    { id: 'lastStocked', label: 'Last Stocked', visible: false, order: 15 },
    { id: 'reorderLevel', label: 'Reorder Level', visible: false, order: 16 },
    { id: 'minStock', label: 'Min Stock', visible: false, order: 17 },
    { id: 'maxStock', label: 'Max Stock', visible: false, order: 18 },
    { id: 'leadTime', label: 'Lead Time', visible: false, order: 19 },
    { id: 'costPrice', label: 'Cost Price', visible: false, order: 20 },
    { id: 'sellingPrice', label: 'Selling Price', visible: false, order: 21 },
    { id: 'profit', label: 'Profit', visible: false, order: 22 },
    { id: 'margin', label: 'Margin', visible: false, order: 23 },
    { id: 'barcode', label: 'Barcode', visible: false, order: 24 },
    { id: 'description', label: 'Description', visible: false, order: 25 },
    { id: 'notes', label: 'Notes', visible: false, order: 26 },
    { id: 'tags', label: 'Tags', visible: false, order: 27 },
    { id: 'createdDate', label: 'Created Date', visible: false, order: 28 },
    { id: 'updatedDate', label: 'Updated Date', visible: false, order: 29 },
    { id: 'createdBy', label: 'Created By', visible: false, order: 30 },
    { id: 'updatedBy', label: 'Updated By', visible: false, order: 31 },
    { id: 'actions', label: 'Actions', visible: true, order: 32 }
  ];
  
  showColumnSelector = false;
  selectedColumns = new Set<string>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private snackBar: MatSnackBar
  ) {
    this.searchForm = this.fb.group({
      searchTerm: [''],
      category: [''],
      status: [''],
      minPrice: [''],
      maxPrice: ['']
    });
  }

  ngOnInit() {
    this.loadInventory();
    this.setupFormListeners();
    // Initialize selected columns with visible ones
    this.updateDisplayedColumns();
  }

  updateDisplayedColumns(): void {
    this.displayedColumns = this.allColumns
      .filter(col => col.visible)
      .sort((a, b) => a.order - b.order)
      .map(col => col.id);
  }

  toggleColumnSelector(): void {
    this.showColumnSelector = !this.showColumnSelector;
  }

  toggleColumn(columnId: string): void {
    if (this.selectedColumns.has(columnId)) {
      this.selectedColumns.delete(columnId);
    this.snackBar.open(`Hidden ${this.getColumnLabel(columnId)} column`, 'Close', { duration: 2000 });
    } else {
      this.selectedColumns.add(columnId);
      this.snackBar.open(`Shown ${this.getColumnLabel(columnId)} column`, 'Close', { duration: 2000 });
    }
    this.updateDisplayedColumns();
  }

  getColumnLabel(columnId: string): string {
    const column = this.allColumns.find(col => col.id === columnId);
    return column ? column.label : columnId;
  }

  getColumnValue(item: InventoryItem, columnId: string): any {
    switch (columnId) {
      case 'id': return item.id;
      case 'name': return item.name;
      case 'category': return item.category;
      case 'sku': return item.sku;
      case 'quantity': return item.quantity;
      case 'price': return `$${item.price.toFixed(2)}`;
      case 'status': return item.status;
      case 'supplier': return item.supplier || 'N/A';
      case 'brand': return item.brand || 'N/A';
      case 'weight': return item.weight ? `${item.weight} kg` : 'N/A';
      case 'dimensions': return item.dimensions || 'N/A';
      case 'warehouse': return item.warehouse || 'N/A';
      case 'location': return item.location || 'N/A';
      case 'lastStocked': return item.lastStocked || 'N/A';
      case 'reorderLevel': return item.reorderLevel || 'N/A';
      case 'minStock': return item.minStock || 'N/A';
      case 'maxStock': return item.maxStock || 'N/A';
      case 'leadTime': return item.leadTime || 'N/A';
      case 'costPrice': return item.costPrice ? `$${item.costPrice.toFixed(2)}` : 'N/A';
      case 'sellingPrice': return item.sellingPrice ? `$${item.sellingPrice.toFixed(2)}` : 'N/A';
      case 'profit': return item.profit ? `$${item.profit.toFixed(2)}` : 'N/A';
      case 'margin': return item.margin ? `${item.margin}%` : 'N/A';
      case 'barcode': return item.barcode || 'N/A';
      case 'description': return item.description || 'N/A';
      case 'notes': return item.notes || 'N/A';
      case 'tags': return item.tags || 'N/A';
      case 'createdDate': return item.createdDate || 'N/A';
      case 'updatedDate': return item.updatedDate || 'N/A';
      case 'createdBy': return item.createdBy || 'N/A';
      case 'updatedBy': return item.updatedBy || 'N/A';
      default: return 'N/A';
    }
  }

  resetColumns(): void {
    // Reset to default visible columns
    this.selectedColumns.clear();
    this.allColumns
      .filter(col => col.visible)
      .forEach(col => this.selectedColumns.add(col.id));
    this.updateDisplayedColumns();
    this.snackBar.open('Columns reset to default', 'Close', { duration: 2000 });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadInventory() {
    this.apiService.getInventory().subscribe(items => {
      this.originalData = items.map(item => ({ ...item, selected: false }));
      this.dataSource.data = this.originalData;
    });
  }

  setupFormListeners() {
    this.searchForm.valueChanges.subscribe(() => {
      this.applyFilters();
    });
  }

  applyFilters() {
    const { searchTerm, category, status, minPrice, maxPrice } = this.searchForm.value;
    
    let filteredData = this.originalData.filter(item => {
      const matchesSearch = !searchTerm || 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toString().includes(searchTerm);
      
      const matchesCategory = !category || item.category === category;
      const matchesStatus = !status || item.status === status;
      const matchesMinPrice = !minPrice || item.price >= parseFloat(minPrice);
      const matchesMaxPrice = !maxPrice || item.price <= parseFloat(maxPrice);
      
      return matchesSearch && matchesCategory && matchesStatus && matchesMinPrice && matchesMaxPrice;
    });

    this.dataSource.data = filteredData;
    this.selection.clear();
  }

  onSearch(): void {
    this.applyFilters();
    this.snackBar.open('Search applied', 'Close', { duration: 2000 });
  }

  onReset(): void {
    this.searchForm.reset();
    this.dataSource.data = this.originalData;
    this.selection.clear();
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows && numRows > 0;
  }

  masterToggle() {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.dataSource.data.forEach(row => this.selection.select(row));
    }
  }

  checkboxLabel(row?: InventoryItem): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id}`;
  }

  getSelectedCount(): number {
    return this.selection.selected.length;
  }

  getTotalValue(): number {
    return this.selection.selected.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  bulkDelete() {
    const selectedIds = this.selection.selected.map(item => item.id);
    this.snackBar.open(`Deleted ${selectedIds.length} items`, 'Close', { duration: 3000 });
    this.selection.clear();
  }

  bulkExport() {
    const selectedData = this.selection.selected.length > 0 ? this.selection.selected : this.dataSource.data;
    this.exportToExcel(selectedData);
  }

  editItem(item: InventoryItem) {
    this.snackBar.open(`Editing ${item.name}`, 'Close', { duration: 2000 });
  }

  deleteItem(item: InventoryItem) {
    this.snackBar.open(`Deleted ${item.name}`, 'Close', { duration: 2000 });
  }

  duplicateItem(item: InventoryItem) {
    this.snackBar.open(`Duplicated ${item.name}`, 'Close', { duration: 2000 });
  }

  exportToExcel(data?: InventoryItem[]): void {
    const exportData = (data || this.dataSource.data).map(item => ({
      'ID': item.id,
      'Product Name': item.name,
      'Category': item.category,
      'Quantity': item.quantity,
      'Price': item.price,
      'Total Value': item.price * item.quantity,
      'Status': item.status
    }));

    this.downloadExcelFile(exportData, 'Inventory Data');
  }

  private downloadExcelFile(data: any[], filename: string): void {
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => `"${row[header]}"`).join(','))
    ].join('\n');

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

  getStockStatusClass(quantity: number): string {
    if (quantity === 0) return 'out-of-stock';
    if (quantity < 10) return 'low-stock';
    return 'in-stock';
  }

  getStockStatusIcon(quantity: number): string {
    if (quantity === 0) return 'cancel';
    if (quantity < 10) return 'warning';
    return 'check_circle';
  }
}
