import { Component, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import type { BorrowingCapacityInput } from '../../models/borrowing-capacity';
import { createFinancingGroup, FinancingSection } from '../financing-section/financing-section';
import { createSituationGroup, SituationSection } from '../situation-section/situation-section';

@Component({
  selector: 'app-form-card',
  imports: [ReactiveFormsModule, SituationSection, FinancingSection],
  templateUrl: './form-card.html',
  styleUrl: './form-card.css',
})
export class FormCard {
  readonly calculate = output<BorrowingCapacityInput>();
  readonly form = new FormGroup({
    situation: createSituationGroup(),
    financial: createFinancingGroup(),
  });

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const { situation, financial } = this.form.getRawValue();
    if (situation.revenue === null || financial.interestRate === null) return;

    this.calculate.emit({
      monthlyIncome: situation.revenue,
      monthlyDebts: situation.credit ?? 0,
      savings: situation.savings ?? 0,
      savingsToKeep: situation.savingsToKeep ?? 0,
      loanDuration: financial.duration,
      interestRate: financial.interestRate,
      propertyType: financial.propertyType,
    });
  }
}
