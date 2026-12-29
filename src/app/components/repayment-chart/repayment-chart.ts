import { Component, computed, input } from '@angular/core';
import { HighchartsChartDirective } from 'highcharts-angular';
import type Highcharts from 'highcharts/esm/highcharts';
import type { AnnualBalance } from '../../models/property-project';

const euros = new Intl.NumberFormat('fr-FR', {
  style: 'currency', currency: 'EUR', maximumFractionDigits: 0, minimumFractionDigits: 0,
});

@Component({
  selector: 'app-repayment-chart',
  imports: [HighchartsChartDirective],
  templateUrl: './repayment-chart.html',
  styleUrl: './repayment-chart.css',
})
export class RepaymentChart {
  readonly balances = input.required<AnnualBalance[]>();
  protected readonly options = computed<Highcharts.Options>(() => ({
    chart: {
      type: 'area', backgroundColor: 'transparent', animation: false, allowMutatingData: false,
      spacing: [6, 8, 3, 0], style: { fontFamily: 'var(--font-family)' },
    },
    title: { text: undefined },
    accessibility: { description: 'Capital restant dû à chaque anniversaire du prêt, en euros.' },
    credits: { enabled: false },
    legend: { enabled: false },
    xAxis: {
      min: 0, max: this.balances().at(-1)![0], tickInterval: 5, gridLineWidth: 1,
      gridLineColor: 'var(--color-border)', lineColor: 'var(--color-text-muted)',
      tickColor: 'var(--color-text-muted)', title: { text: '' },
      labels: { format: '{value} ans', style: { color: 'var(--color-text)', fontSize: '0.95rem' } },
    },
    yAxis: {
      min: 0, tickPixelInterval: 40, title: { text: '' }, gridLineColor: 'var(--color-border)',
      labels: { formatter() { return euros.format(Number(this.value)); }, style: { color: 'var(--color-text)', fontSize: '0.95rem' } },
    },
    tooltip: {
      backgroundColor: 'var(--color-surface)',
      borderColor: 'var(--color-border)',
      style: { color: 'var(--color-text)' },
      headerFormat: 'Année {point.key}<br/>',
      pointFormatter() { return '<b>' + euros.format(this.y ?? 0) + '</b>'; },
    },
    plotOptions: { area: { animation: false, lineWidth: 4, marker: { enabled: false } } },
    series: [{
      type: 'area', name: 'Capital restant dû', data: this.balances(), color: 'var(--color-primary)',
      fillColor: {
        linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
        stops: [[0, 'color-mix(in srgb, var(--color-primary-light) 90%, var(--color-primary))'], [1, 'var(--color-surface)']],
      },
    }],
    responsive: { rules: [{ condition: { maxWidth: 480 }, chartOptions: {
      xAxis: { labels: { style: { fontSize: '0.75rem' } } },
      yAxis: { labels: { style: { fontSize: '0.75rem' } } },
    } }] },
  }));
}
