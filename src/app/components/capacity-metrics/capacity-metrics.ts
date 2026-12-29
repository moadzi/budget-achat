import { Component, input } from '@angular/core';
import type { BorrowingCapacityResult } from '../../models/borrowing-capacity';
import { EuroPipe } from '../../pipes/euro.pipe';

@Component({
  selector: 'app-capacity-metrics',
  imports: [EuroPipe],
  templateUrl: './capacity-metrics.html',
})
export class CapacityMetrics {
  readonly result = input.required<BorrowingCapacityResult>();
}
