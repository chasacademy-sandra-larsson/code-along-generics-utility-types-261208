# Generics och utility types

Code-along i tre delar. Vi skriver funktioner och typer som fungerar för många typer utan att tappa typen på vägen, skapar nya typer ur gamla, och hämtar riktig data med en generisk fetch.

## Kom igång

```bash
npm install
npm run dev
```

Öppna adressen som Vite skriver ut och ha DevTools (F12) öppet. Det mesta i dag händer i editorn: **läs typfelen** och hovra över variablerna för att se vilken typ de fått.

Varje fil i `src` har numrerade steg och `TODO`. Gör dem i ordning, och **gissa innan du kör**. Kommentera bort de delar du inte arbetar med i `src/main.ts`.

`npm run check` kör `tsc`, ESLint och Prettier. Den ska vara grön när du är klar.

## Del 1: Generics

`src/1-generics.ts`

1. Problemet: `any` tappar typen.
2. En typparameter `<T>`: typen följer med från in till ut.
3. Generics ni redan har använt: `Array<T>` och `Promise<T>`.
4. En egen generisk typ, `Result<T>`.
5. `extends`: `findById` för allt som har ett `id`.

## Del 2: Utility types

`src/2-utility-types.ts`

1. `Partial`: alla fält blir valfria, för en ändring.
2. `Pick`: bara några fält, för ett kort.
3. `Omit`: alla fält utom några, för en ny produkt utan `id`.
4. `Readonly`: inget får ändras.
5. `Record`: ett objekt med bestämda nycklar, till exempel ett pris per storlek.

## Del 3: En generisk fetch

`src/3-generisk-fetch.ts`

Vi hämtar produkter från [DummyJSON](https://dummyjson.com/docs/products), ett öppet test-API.

1. `fetchJson<T>`: du säger vilken typ du väntar dig av svaret.
2. `Pick`: en funktion som bara kräver de fält den använder.
3. `Omit`: en ny produkt har inget `id`, så den skickas med `POST` utan.
4. `Partial`: en ändring med `PATCH` innehåller bara några fält.
5. Fundera: `<T>` är ett löfte, inte en kontroll. I morgon kontrollerar vi datan.

## Begrepp

| Begrepp            | Betyder                                                                     |
| ------------------ | --------------------------------------------------------------------------- |
| Typparameter `<T>` | En plats för en typ, som fylls i när funktionen används                     |
| `T extends X`      | `T` får vara vilken typ som helst som minst har det som finns i `X`         |
| `Partial<T>`       | Alla fält i `T` blir valfria                                                |
| `Pick<T, K>`       | Bara fälten `K` ur `T`                                                      |
| `Omit<T, K>`       | Alla fält i `T` utom `K`                                                    |
| `Record<K, V>`     | Ett objekt med nycklarna `K`, där alla värden är `V`                        |
| `Readonly<T>`      | Inga fält i `T` kan ändras                                                  |
| `fetchJson<T>`     | En fetch som returnerar `Promise<T>`. TypeScript litar på att svaret är `T` |

## Uppsättning

Projektet skapades med `npm create vite@latest -- --template vanilla-ts`. TypeScript är nedgraderat till `~6.0.3`, eftersom `typescript-eslint` ännu inte stöder TypeScript 7.
