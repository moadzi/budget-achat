import { Component, input } from '@angular/core';
import { EuroPipe } from '../../pipes/euro.pipe';

@Component({
  selector: 'app-result-card',
  imports: [EuroPipe],
  styleUrl: './result-card.css',
  templateUrl: './result-card.html',
})
export class ResultCard {
  readonly amount = input.required<number>();
  readonly heading = input('Prix du bien estimé');
  readonly caption = input('Selon vos hypothèses de financement');
  readonly unit = input('');
  readonly precision = input<'whole' | 'estimate'>('estimate');
}
