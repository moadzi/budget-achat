import { Pipe, PipeTransform } from '@angular/core';

const euros = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const wholeEuros = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

@Pipe({ name: 'euro' })
export class EuroPipe implements PipeTransform {
  transform(amount: number, precision: 'exact' | 'whole' | 'estimate' = 'exact'): string {
    if (precision === 'whole') return wholeEuros.format(amount);
    if (precision === 'estimate') {
      return wholeEuros.format(amount >= 1000 ? Math.round(amount / 1000) * 1000 : amount);
    }
    return euros.format(amount);
  }
}
