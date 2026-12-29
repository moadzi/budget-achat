import { DEFAULT_CAPACITY_INPUT } from '../models/borrowing-capacity';
import { BorrowingCapacityService } from './borrowing-capacity.service';

describe('BorrowingCapacityService', () => {
  const service = new BorrowingCapacityService();

  it('funds the purchase price and fees within the monthly payment including insurance', () => {
    const result = service.calculate(DEFAULT_CAPACITY_INPUT);
    expect(result.monthlyPayment).toBe(1050);
    expect(result.contribution).toBe(30000);
    expect(result.retainedSavings).toBe(10000);
    expect(result.loanAmount).toBeCloseTo(201358.92, 2);
    expect(result.propertyPrice).toBeCloseTo(215217.60, 2);
    expect(result.propertyPrice + result.purchaseFees).toBeCloseTo(result.loanAmount + result.contribution);
  });

  it('handles a zero interest loan and the lower fee assumption for a new home', () => {
    const result = service.calculate({ ...DEFAULT_CAPACITY_INPUT, interestRate: 0, propertyType: 'new' });
    expect(result.loanAmount / 300 + result.loanAmount * 0.0025 / 12).toBeCloseTo(1050);
    expect(result.purchaseFees).toBeCloseTo(result.propertyPrice * 0.025);
  });

  it('limits debt repayments and retained savings to the available amounts', () => {
    const result = service.calculate({ ...DEFAULT_CAPACITY_INPUT, monthlyDebts: 1500, savings: 5000 });
    expect(result.monthlyPayment).toBe(0);
    expect(result.retainedSavings).toBe(5000);
    expect(result.propertyPrice).toBe(0);
    expect(result.contribution).toBe(0);
  });

  it('finances the purchase including fees and tracks the amortized principal each year', () => {
    const result = service.simulateProject(service.defaultProject);
    expect(result.purchaseFees).toBe(21000);
    expect(result.loanAmount).toBe(266000);
    expect(result.loanPayment).toBeCloseTo(1331.66, 2);
    expect(result.monthlyBudget).toBeCloseTo(1510.41, 2);
    expect(result.balances[0]).toEqual([0, 266000]);
    let balance = result.loanAmount;
    for (let month = 1; month <= 300; month++) {
      balance += balance * 0.035 / 12 - result.loanPayment;
      if (month % 12 === 0) expect(result.balances[month / 12][1]).toBeCloseTo(balance, 5);
    }
    expect(result.balances.at(-1)).toEqual([25, 0]);
  });

  it('handles a zero rate, custom fees and a contribution covering the whole purchase', () => {
    const project = { ...service.defaultProject, interestRate: 0, loanDuration: 10, purchaseFeePercent: 0 };
    const result = service.simulateProject(project);
    expect(result.purchaseFees).toBe(0);
    expect(result.balances[5][1]).toBeCloseTo(result.loanAmount / 2);
    const cash = service.simulateProject({ ...project, contribution: 300000 });
    expect(cash.loanPayment).toBe(0);
    expect(cash.monthlyInsurance).toBe(0);
    expect(cash.monthlyBudget).toBeCloseTo(project.monthlyCharges + project.annualPropertyTax / 12);
    expect(cash.balances.every(([, balance]) => balance === 0)).toBe(true);
  });
});
