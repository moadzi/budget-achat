import { Component, inject, signal } from '@angular/core';
import { PageIntro } from '../../components/page-intro/page-intro';
import { CapacityMetrics } from '../../components/capacity-metrics/capacity-metrics';
import { FinancingBreakdown } from '../../components/financing-breakdown/financing-breakdown';
import { FormCard } from '../../components/form-card/form-card';
import { ResultCard } from '../../components/result-card/result-card';
import { BorrowingCapacityInput, DEFAULT_CAPACITY_INPUT } from '../../models/borrowing-capacity';
import { BorrowingCapacityService } from '../../services/borrowing-capacity.service';

@Component({
  selector: 'app-capacity-page',
  imports: [PageIntro, FormCard, ResultCard, CapacityMetrics, FinancingBreakdown],
  templateUrl: './capacity-page.html',
})
export class CapacityPage {
  private readonly calculator = inject(BorrowingCapacityService);
  protected readonly result = signal(this.calculator.calculate(DEFAULT_CAPACITY_INPUT));

  protected calculate(input: BorrowingCapacityInput): void {
    this.result.set(this.calculator.calculate(input));
  }
}
