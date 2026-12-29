import { Component, input } from '@angular/core';
import type { PropertyProjectResult } from '../../models/property-project';
import { EuroPipe } from '../../pipes/euro.pipe';

@Component({
  selector: 'app-project-costs',
  imports: [EuroPipe],
  templateUrl: './project-costs.html',
})
export class ProjectCosts {
  readonly result = input.required<PropertyProjectResult>();
}
