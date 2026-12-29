import { Component, inject } from '@angular/core';
import { isActive, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { BorrowingCapacityService } from '../../services/borrowing-capacity.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected readonly isProject = isActive('/simulate', inject(Router));
  protected readonly assumptions = inject(BorrowingCapacityService).assumptions;
  protected readonly percent = new Intl.NumberFormat('fr-FR', {
    style: 'percent',
    maximumFractionDigits: 2,
  });
}
