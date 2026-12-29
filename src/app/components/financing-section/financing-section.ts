import { Component, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DEFAULT_CAPACITY_INPUT as defaults } from '../../models/borrowing-capacity';

export function createFinancingGroup() {
  return new FormGroup({
    duration: new FormControl(defaults.loanDuration, { nonNullable: true, validators: Validators.required }),
    interestRate: new FormControl(defaults.interestRate, [Validators.required, Validators.min(0)]),
    propertyType: new FormControl(defaults.propertyType, { nonNullable: true }),
  });
}

@Component({
  selector: 'app-financing-section',
  imports: [ReactiveFormsModule],
  templateUrl: './financing-section.html',
  styleUrls: ['../form-card/form-fields.css', './financing-section.css'],
})
export class FinancingSection {
  readonly group = input.required<ReturnType<typeof createFinancingGroup>>();
  protected readonly years = [10, 15, 20, 25];
  protected readonly suggestedRates = [2, 2.5, 3, 3.5, 4, 4.5, 5];
  protected readonly rateFormat = new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });
}
