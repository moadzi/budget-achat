import { Component, inject, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import type { PropertyProjectInput } from '../../models/property-project';
import { BorrowingCapacityService } from '../../services/borrowing-capacity.service';
import { ProjectNumber } from './project-number';

@Component({
  selector: 'app-project-form',
  imports: [ProjectNumber, ReactiveFormsModule],
  templateUrl: './project-form.html',
  styleUrls: ['../form-card/form-fields.css', './project-form.css'],
})
export class ProjectForm {
  readonly calculate = output<PropertyProjectInput>();
  private readonly calculator = inject(BorrowingCapacityService);
  private readonly defaults = this.calculator.defaultProject;
  protected readonly years = [10, 15, 20, 25];
  protected readonly defaultFees = this.calculator.assumptions.purchaseFeeRate;
  protected readonly percent = new Intl.NumberFormat('fr-FR', { style: 'percent', maximumFractionDigits: 2 });

  readonly form = new FormGroup({
    propertyPrice: new FormControl(this.defaults.propertyPrice, [Validators.required, Validators.min(0.01)]),
    contribution: new FormControl(this.defaults.contribution, Validators.min(0)),
    propertyType: new FormControl(this.defaults.propertyType, { nonNullable: true }),
    loanDuration: new FormControl(this.defaults.loanDuration, { nonNullable: true }),
    interestRate: new FormControl(this.defaults.interestRate, [Validators.required, Validators.min(0)]),
    purchaseFeePercent: new FormControl<number | null>(null, Validators.min(0)),
    annualInsurancePercent: new FormControl(this.defaults.annualInsurancePercent, Validators.min(0)),
    monthlyCharges: new FormControl(this.defaults.monthlyCharges, Validators.min(0)),
    annualPropertyTax: new FormControl(this.defaults.annualPropertyTax, Validators.min(0)),
  });

  submit(element: HTMLFormElement): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      const field = element.querySelector<HTMLInputElement>('input.ng-invalid');
      field?.closest('details')?.setAttribute('open', '');
      field?.focus();
      return;
    }
    const value = this.form.getRawValue();
    if (value.propertyPrice === null || value.interestRate === null) return;
    this.calculate.emit({
      ...value,
      propertyPrice: value.propertyPrice,
      interestRate: value.interestRate,
      contribution: value.contribution ?? 0,
      annualInsurancePercent: value.annualInsurancePercent ?? 0,
      monthlyCharges: value.monthlyCharges ?? 0,
      annualPropertyTax: value.annualPropertyTax ?? 0,
    });
  }
}
