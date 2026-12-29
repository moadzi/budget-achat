import type { BorrowingCapacityInput } from './borrowing-capacity';

export interface PropertyProjectInput {
  propertyPrice: number;
  contribution: number;
  propertyType: BorrowingCapacityInput['propertyType'];
  loanDuration: number;
  interestRate: number;
  purchaseFeePercent: number | null;
  annualInsurancePercent: number;
  monthlyCharges: number;
  annualPropertyTax: number;
}

export type AnnualBalance = [year: number, principal: number];

export interface PropertyProjectResult {
  purchaseFees: number;
  loanAmount: number;
  loanPayment: number;
  monthlyInsurance: number;
  monthlyBudget: number;
  balances: AnnualBalance[];
}
