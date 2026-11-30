# TaskFlow

TaskFlow är en enkel uppgiftshanterare byggd med React och JavaScript.

## Funktioner

- Skapa nya uppgifter
- Slutföra uppgifter
- Ta bort uppgifter
- Filtrera uppgifter
- Spara uppgifter i LocalStorage
- Loggning av händelser och fel
- Övervakning av skapade uppgifter och fel

## Starta projektet

Installera paketen:

npm install

Starta appen:

npm run dev

## Tester

Kör enhetstester med Vitest:

npm run test:run

Kör E2E-tester med Playwright:

npx playwright test

## Testresultat

Vitest: 5 tester godkända.
![Vitest – 5 godkända tester](image.png)

Playwright: 3 tester godkända.
![Playwright – 3 godkända tester](image-1.png)

## Loggning och övervakning

Händelser loggas med datum, tid och information i webbläsarens konsol.

Övervakningen visar antal skapade uppgifter och antal fel.

## Simulerad incident

Ett sparfel simulerades genom att aktivera funktionen "Simulera sparfel".

När en ny uppgift försökte skapas sparades den inte. Felet loggades i konsolen och felräknaren ökade.

När simuleringen stängdes av fungerade appen normalt igen.

## GitHub Actions

Projektet använder GitHub Actions för att automatiskt köra tester vid varje push till GitHub.

Följande tester körs:

- Vitest: 5 enhetstester
- Playwright: 3 E2E-tester

Testresultatet visas under fliken Actions på GitHub.

En genomförd körning har kontrollerats och samtliga tester godkändes.
![github-actions](image-2.png)
