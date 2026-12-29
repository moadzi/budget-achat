import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { EuroPipe } from '../../pipes/euro.pipe';

@Component({
  selector: 'app-project-number',
  imports: [ReactiveFormsModule, EuroPipe],
  template: `
    <label [for]="fieldId()">{{ label() }}<span class="sr-only">{{ unit() === 'euro' ? ' (en euros)' : ' (en pourcentage)' }}</span></label>
    <div class="number-field">
      <input type="number" step="any" [id]="fieldId()" [formControl]="control()"
        [attr.min]="minimum()" [attr.aria-required]="control().hasValidator(required)"
        [placeholder]="placeholder()" [attr.aria-invalid]="control().touched && control().invalid"
        [attr.aria-describedby]="control().touched && control().invalid ? fieldId() + '-error' : null" />
      @let value = control().value;
      @if (value !== null) {
        <span class="formatted-number" aria-hidden="true">
          {{ unit() === 'euro' ? (value | euro) : percent.format(value) + ' %' }}
        </span>
      }
    </div>
    @if (control().touched && control().invalid) {
      <p class="error" [id]="fieldId() + '-error'">
        {{ control().hasError('required') ? 'Ce champ est obligatoire.' :
           minimum() > 0 ? 'Saisissez un prix d’au moins 0,01 €.' : 'Saisissez une valeur positive ou nulle.' }}
      </p>
    }
  `,
  styleUrls: ['../form-card/form-fields.css', './project-number.css'],
})
export class ProjectNumber {
  readonly fieldId = input.required<string>();
  readonly label = input.required<string>();
  readonly control = input.required<FormControl<number | null>>();
  readonly unit = input<'euro' | 'percent'>('euro');
  readonly minimum = input(0);
  readonly placeholder = input('');
  protected readonly required = Validators.required;
  protected readonly percent = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
}
