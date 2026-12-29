import { Component, input } from '@angular/core';
import type { BorrowingCapacityResult } from '../../models/borrowing-capacity';
import { EuroPipe } from '../../pipes/euro.pipe';

@Component({
  selector: 'app-financing-breakdown',
  imports: [EuroPipe],
  templateUrl: './financing-breakdown.html',
  styleUrl: './financing-breakdown.css',
})
export class FinancingBreakdown {
  readonly result = input.required<BorrowingCapacityResult>();
}
