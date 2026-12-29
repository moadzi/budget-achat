import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { provideHighcharts } from 'highcharts-angular';
import { SimulatePage } from './simulate-page';

describe('SimulatePage', () => {
  it('updates the budget and fees on submission when the property type changes', async () => {
    TestBed.configureTestingModule({
      imports: [SimulatePage],
      providers: [provideRouter([]), provideHighcharts()],
    });
    const fixture = TestBed.createComponent(SimulatePage);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const amounts = () => page.querySelector('app-project-costs')!.textContent.replace(/\s/g, '');
    expect(amounts()).toContain('21000€');
    page.querySelector<HTMLInputElement>('input[value="new"]')!.click();
    expect(amounts()).toContain('21000€');
    page.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await fixture.whenStable();
    expect(amounts()).toContain('7000€');
    expect(amounts()).toContain('252000€');
  });
});
