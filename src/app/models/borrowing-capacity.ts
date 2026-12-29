export interface BorrowingCapacityInput {
  monthlyIncome: number;
  monthlyDebts: number;
  savings: number;
  savingsToKeep: number;
  loanDuration: number;
  interestRate: number;
  propertyType: 'old' | 'new';
}

export const DEFAULT_CAPACITY_INPUT: BorrowingCapacityInput = {
  monthlyIncome: 3000,
  monthlyDebts: 0,
  savings: 40000,
  savingsToKeep: 10000,
  loanDuration: 25,
  interestRate: 3.5,
  propertyType: 'old',
};

export interface BorrowingCapacityResult {
  monthlyPayment: number;
  contribution: number;
  retainedSavings: number;
  loanAmount: number;
  purchaseFees: number;
  propertyPrice: number;
}
