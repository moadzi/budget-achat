import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-intro',
  template: `
    <header class="page-intro">
      <h1>{{ heading() }}</h1>
      <p>{{ description() }}</p>
    </header>
  `,
})
export class PageIntro {
  readonly heading = input.required<string>();
  readonly description = input.required<string>();
}
