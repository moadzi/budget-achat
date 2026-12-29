import { Injectable } from '@angular/core';
import type { BorrowingCapacityInput, BorrowingCapacityResult } from '../models/borrowing-capacity';
import type { AnnualBalance, PropertyProjectInput, PropertyProjectResult } from '../models/property-project';

@Injectable({ providedIn: 'root' })
export class BorrowingCapacityService {
  readonly assumptions = {
    incomeShare: 0.35,
    annualInsurance: 0.0025,
    purchaseFeeRate: { old: 0.075, new: 0.025 },
  } as const;

  readonly defaultProject: PropertyProjectInput = {
    propertyPrice: 280000,
    contribution: 35000,
    propertyType: 'old',
    loanDuration: 25,
    interestRate: 3.5,
    purchaseFeePercent: null,
    annualInsurancePercent: this.assumptions.annualInsurance * 100,
    monthlyCharges: 80,
    annualPropertyTax: 520,
  };

  calculate(input: BorrowingCapacityInput): BorrowingCapacityResult {
    const { incomeShare, annualInsurance, purchaseFeeRate } = this.assumptions;
    const monthlyPayment = Math.max(0, input.monthlyIncome * incomeShare - input.monthlyDebts);
    const retainedSavings = Math.min(input.savings, input.savingsToKeep);
    const contribution = input.savings - retainedSavings;
    const months = input.loanDuration * 12;
    const monthlyRate = input.interestRate / 100 / 12;

    const paymentPerEuro = this.paymentFactor(months, monthlyRate);
    const loanAmount = monthlyPayment / (paymentPerEuro + annualInsurance / 12);
    const propertyPrice = (loanAmount + contribution) / (1 + purchaseFeeRate[input.propertyType]);
    const purchaseFees = propertyPrice * purchaseFeeRate[input.propertyType];

    return { monthlyPayment, retainedSavings, contribution, loanAmount, propertyPrice, purchaseFees };
  }

  simulateProject(input: PropertyProjectInput): PropertyProjectResult {
    const feeRate = input.purchaseFeePercent === null
      ? this.assumptions.purchaseFeeRate[input.propertyType]
      : input.purchaseFeePercent / 100;
    const purchaseFees = input.propertyPrice * feeRate;
    const loanAmount = Math.max(0, input.propertyPrice + purchaseFees - input.contribution);
    const months = input.loanDuration * 12;
    const monthlyRate = input.interestRate / 100 / 12;
    const loanPayment = loanAmount * this.paymentFactor(months, monthlyRate);
    const monthlyInsurance = loanAmount * input.annualInsurancePercent / 100 / 12;
    const monthlyBudget = loanPayment + monthlyInsurance + input.monthlyCharges + input.annualPropertyTax / 12;

    // At each anniversary the balance is the present value of the remaining instalments.
    const balances: AnnualBalance[] = [[0, loanAmount]];
    for (let year = 1; year < input.loanDuration; year++) {
      const remainingMonths = months - year * 12;
      balances.push([year, loanPayment / this.paymentFactor(remainingMonths, monthlyRate)]);
    }
    balances.push([input.loanDuration, 0]);

    return { purchaseFees, loanAmount, loanPayment, monthlyInsurance, monthlyBudget, balances };
  }

  private paymentFactor(months: number, monthlyRate: number): number {
    return monthlyRate === 0
      ? 1 / months
      : monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate));
  }
}
