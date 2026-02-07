import { Component, HostListener, ElementRef } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navigation-menu',
  imports: [
    MatSidenavModule, 
    MatToolbarModule, 
    MatIconModule, 
    MatListModule, 
    MatExpansionModule, 
    MatDividerModule, 
    MatMenuModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    RouterModule, 
    CommonModule
  ],
  templateUrl: './navigation-menu.html',
  styleUrls: ['./navigation-menu.scss'],
})
export class NavigationMenu {
  searchSidebarOpen = false;
  currentRoute = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private elementRef: ElementRef
  ) {
    this.router.events.subscribe(() => {
      this.currentRoute = this.router.url;
    });
  }

  get isLoggedIn() {
    return this.authService.isLoggedIn();
  }

  get currentUser() {
    return this.authService.currentUser();
  }

  onLogout(): void {
    this.authService.logout();
  }

  toggleSearchSidebar(): void {
    this.searchSidebarOpen = !this.searchSidebarOpen;
  }

  onMainContentClick(event: MouseEvent): void {
    // Close sidebar if it's open and the click is not on the sidebar
    if (this.searchSidebarOpen) {
      this.searchSidebarOpen = false;
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    // Close sidebar if click is outside the component and sidebar is open
    if (this.searchSidebarOpen && !this.elementRef.nativeElement.contains(event.target)) {
      this.searchSidebarOpen = false;
    }
  }
}
