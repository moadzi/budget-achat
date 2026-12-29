import { Component, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DEFAULT_CAPACITY_INPUT as defaults } from '../../models/borrowing-capacity';
import { EuroPipe } from '../../pipes/euro.pipe';

export function createSituationGroup() {
  return new FormGroup({
    revenue: new FormControl(defaults.monthlyIncome, [Validators.required, Validators.min(0)]),
    credit: new FormControl(defaults.monthlyDebts, Validators.min(0)),
    savings: new FormControl(defaults.savings, Validators.min(0)),
    savingsToKeep: new FormControl(defaults.savingsToKeep, Validators.min(0)),
  });
}

@Component({
  selector: 'app-situation-section',
  imports: [ReactiveFormsModule, EuroPipe],
  templateUrl: './situation-section.html',
  styleUrl: '../form-card/form-fields.css',
})
export class SituationSection {
  readonly group = input.required<ReturnType<typeof createSituationGroup>>();
  protected readonly fields = [
    { key: 'revenue', label: 'Revenus nets mensuels du foyer' },
    { key: 'credit', label: 'Crédits en cours par mois' },
    { key: 'savings', label: 'Épargne disponible' },
    { key: 'savingsToKeep', label: 'Épargne à conserver' },
  ] as const;
}
