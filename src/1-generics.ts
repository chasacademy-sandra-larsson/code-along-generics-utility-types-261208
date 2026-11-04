// Del 1: Generics

// export {} gör filen till en modul, så att namnen här inte krockar med de andra delarna.
export {};

// 1. Problemet: samma funktion för olika typer
// TODO: skriv const firstAny = (items: any[]) => items[0]. Vilken typ får firstAny([10, 20])?
//       (ESLint klagar på any. Det är poängen.)
// TODO: skriv om den som first<T>(items: readonly T[]): T | undefined.
//       Hovra över first([10, 20, 30]) och first(['Ada', 'Grace']). Vad blev T?

// 2. TypeScript räknar ut T själv. Ibland vill man skriva den.
// TODO: anropa first<string>([]). Vilken typ får resultatet?

// 3. Generics ni redan har använt
// TODO: skriv typerna för en array med priser som Array<number>,
//       en new Map<string, number>() och ett Promise<string>.

// 4. En generisk typ
// TODO: skriv type Pair<A, B> = { first: A; second: B } och skapa ett par av string och number.

// 5. extends: begränsa vad T får vara
// TODO: skriv longest<T>(a: T, b: T) som returnerar den längsta. Vad säger TypeScript om a.length?
// TODO: lägg till <T extends { length: number }>. Prova med strängar, arrayer och sedan longest(10, 20).

// 6. Egen generisk funktion
const products = [
  { id: 'kaffe', name: 'Kaffe', price: 39 },
  { id: 'bulle', name: 'Kanelbulle', price: 35 },
];
const users = [{ id: 'u1', name: 'Ada', email: 'ada@example.com' }];
// TODO: skriv findById<T extends { id: string }>(items: readonly T[], id: string): T | undefined.
//       Använd den på både products och users. Kan du nå price och email på resultatet?

// 7. Varför inte bara { id: string } som parametertyp?
// TODO: skriv samma funktion utan typparameter, med items: { id: string }[].
//       Försök läsa .price på resultatet. Vad hände med typen?
console.log(products, users);
