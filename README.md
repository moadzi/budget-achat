# BudgetAchat

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.2.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Publishing to GitHub Pages

1. In the repository's [Pages settings](https://github.com/moadzi/budget-achat/settings/pages), set **Build and deployment → Source** to **GitHub Actions**.
2. Push to `main`. The **Unit tests and Pages** workflow runs the tests, builds the app, and publishes it if both steps pass. Pushes to other branches run the tests only.
3. Open the [Actions tab](https://github.com/moadzi/budget-achat/actions/workflows/unit-tests.yml) to see the deployment status. After the first successful deployment, visit [Budget Achat](https://moadzi.github.io/budget-achat/).

To build the same site locally, run `npm ci` and then `npm run build:pages`. The publishable files are in `dist/budget-achat/browser/`. The Pages build uses the repository path for assets and includes entry points for direct links to both simulators.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
