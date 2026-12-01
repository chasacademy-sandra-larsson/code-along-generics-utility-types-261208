// Del 3: Discriminated unions
//
// Förra veckan smalnade vi av unions med typeof och truthiness. Men hur vet TypeScript vilken
// sorts objekt det är, när båda är objekt?

// export {} gör filen till en modul, så att namnen här inte krockar med de andra delarna.
export {};

// 1. in: finns egenskapen?
export type Drink = { name: string; temperature: 'hot' | 'cold' };
export type Pastry = { name: string; glutenFree: boolean };

const describe = (item: Drink | Pastry): string => {
  // TODO: prova item.temperature här. Vad säger TypeScript?
  // TODO: använd if ('temperature' in item) för att skriva olika text för dryck och bakverk.
  return item.name;
};
console.log(
  '1.',
  describe({ name: 'Te', temperature: 'hot' }),
  describe({ name: 'Bulle', glutenFree: false }),
);

// 2. Discriminated unions. Kaféet tar tre betalsätt, med olika data.
//    Fältet kind finns i alla tre, med ett eget literal-värde. Det är diskriminanten.
export type Card = { kind: 'card'; last4: string };
export type Swish = { kind: 'swish'; phone: string };
export type Invoice = { kind: 'invoice'; email: string; dueDays: number };

// TODO: skriv type Payment = Card | Swish | Invoice.

// 3. switch på kind
// TODO: skriv describePayment(payment: Payment): string med en switch på payment.kind.
//       Hovra över payment i varje case. Vilken typ har den?

// 4. assertNever: glöm inget fall. never är typen för något som inte kan finnas.
// TODO: lägg till assertNever och anropa den i default:
// const assertNever = (value: never): never => {
//   throw new Error(`Ohanterat fall: ${JSON.stringify(value)}`);
// };

// TODO: lägg till type GiftCard = { kind: 'giftcard'; code: string } i Payment.
//       Var säger TypeScript ifrån nu? Varför är det bra?
