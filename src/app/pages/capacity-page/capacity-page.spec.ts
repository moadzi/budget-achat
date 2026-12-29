import { TestBed } from '@angular/core/testing';
import { CapacityPage } from './capacity-page';

describe('CapacityPage', () => {
  it('recalculates the estimate on valid submissions and keeps it when income is cleared', async () => {
    TestBed.configureTestingModule({ imports: [CapacityPage] });
    const fixture = TestBed.createComponent(CapacityPage);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const price = () => page.querySelector('.price')!.textContent.replace(/\s/g, '');
    const income = page.querySelector<HTMLInputElement>('#revenue')!;
    const submit = page.querySelector<HTMLButtonElement>('[type="submit"]')!;

    expect(price()).toBe('215000€');
    income.value = '4500';
    income.dispatchEvent(new Event('input'));
    submit.click();
    await fixture.whenStable();
    expect(price()).toBe('309000€');

    income.value = '';
    income.dispatchEvent(new Event('input'));
    submit.click();
    await fixture.whenStable();
    expect(price()).toBe('309000€');
    expect(page.querySelector('#revenue-error')?.textContent).toContain('Indiquez vos revenus');
  });
});
