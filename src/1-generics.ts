// Del 1: Generics

// export {} gör filen till en modul, så att namnen här inte krockar med de andra delarna.
export {};

// 1. Problemet: any tappar typen
// TODO: skriv const firstAny = (items: any[]) => items[0].
//       Hovra över firstAny([39, 45]). Vilken typ fick resultatet?
//       (ESLint klagar på any. Det är poängen.)

// 2. En typparameter: typen följer med från in till ut
// TODO: skriv om den som const first = <T>(items: T[]): T => items[0].
//       Hovra över first([39, 45]) och first(['latte', 'te']). Vad blev T?

// 3. Generics ni redan har använt
// TODO: skriv en array med priser som Array<number>, och ett Promise<string>
//       med Promise.resolve('klart').

// 4. En egen generisk typ
// TODO: skriv type Result<T> = { ok: boolean; data: T }.
//       Skapa en Result<string[]> med några drycker och en Result<number> med en summa.

// 5. extends: T måste ha ett id
const products = [
  { id: 'kaffe', name: 'Kaffe', price: 39 },
  { id: 'bulle', name: 'Kanelbulle', price: 35 },
];
const users = [{ id: 'u1', name: 'Ada', email: 'ada@example.com' }];
// TODO: skriv findById<T>(items: T[], id: string) med items.find. Vad säger TypeScript om item.id?
// TODO: lägg till <T extends { id: string }>. Använd den på både products och users.
//       Kan du nå price och email på resultatet?
console.log(products, users);
