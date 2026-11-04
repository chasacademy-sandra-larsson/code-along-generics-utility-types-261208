# Generics, utility types och moduler

Code-along i tre delar. Vi skriver funktioner och typer som fungerar för många typer utan att tappa typen på vägen, skapar nya typer ur gamla, och delar upp koden i moduler.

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

1. `any` mot en typparameter `<T>`.
2. När man skriver `T` själv.
3. Generics ni redan har använt: `Array<T>`, `Map<K, V>`, `Promise<T>`.
4. En generisk typ, `Pair<A, B>`.
5. `extends`: begränsa vad `T` får vara.
6. En egen generisk funktion: `findById` för allt som har ett `id`.
7. Varför inte bara `{ id: string }` som parametertyp?

## Del 2: Utility types

`src/2-utility-types.ts`

`Partial`, `Pick`, `Omit`, `Record` och `Readonly`, och hur de kombineras.

## Del 3: Moduler i TypeScript

`src/3-moduler/`

Dela upp en fil i `types.ts`, `products.ts`, `format.ts` och `main.ts`. `import type`, och vad som händer med typerna när koden byggs.

## Begrepp

| Begrepp            | Betyder                                                             |
| ------------------ | ------------------------------------------------------------------- |
| Typparameter `<T>` | En plats för en typ, som fylls i när funktionen används             |
| `T extends X`      | `T` får vara vilken typ som helst som minst har det som finns i `X` |
| `Partial<T>`       | Alla fält i `T` blir valfria                                        |
| `Pick<T, K>`       | Bara fälten `K` ur `T`                                              |
| `Omit<T, K>`       | Alla fält i `T` utom `K`                                            |
| `Record<K, V>`     | Ett objekt med nycklarna `K`, där alla värden är `V`                |
| `Readonly<T>`      | Inga fält i `T` kan ändras                                          |
| `import type`      | Importerar bara en typ. Raden försvinner när koden byggs            |

## Uppsättning

Projektet skapades med `npm create vite@latest -- --template vanilla-ts`. TypeScript är nedgraderat till `~6.0.3`, eftersom `typescript-eslint` ännu inte stöder TypeScript 7.
