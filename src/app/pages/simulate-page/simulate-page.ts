import { Component, inject, signal } from '@angular/core';
import { ProjectCosts } from '../../components/project-costs/project-costs';
import { ProjectForm } from '../../components/project-form/project-form';
import { PageIntro } from '../../components/page-intro/page-intro';
import { RepaymentChart } from '../../components/repayment-chart/repayment-chart';
import { ResultCard } from '../../components/result-card/result-card';
import type { PropertyProjectInput } from '../../models/property-project';
import { BorrowingCapacityService } from '../../services/borrowing-capacity.service';

@Component({
  imports: [PageIntro, ProjectForm, ResultCard, ProjectCosts, RepaymentChart],
  selector: 'app-simulate-page',
  templateUrl: './simulate-page.html',
})
export class SimulatePage {
  private readonly calculator = inject(BorrowingCapacityService);
  protected readonly result = signal(this.calculator.simulateProject(this.calculator.defaultProject));

  protected calculate(project: PropertyProjectInput): void {
    this.result.set(this.calculator.simulateProject(project));
  }
}
