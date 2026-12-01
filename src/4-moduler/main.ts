// Del 3: Moduler i TypeScript

// Den här filen gör allt själv. Dela upp den.
// TODO: flytta typerna till types.ts och exportera dem.
// TODO: flytta produkterna till products.ts och formateringen till format.ts.
// TODO: importera typen med import type { Product } from './types'.
//       Prova utan ordet type. Vad säger TypeScript, och varför? (Titta på verbatimModuleSyntax i tsconfig.)
// TODO: kör npm run build och öppna filen i dist/assets. Finns typerna kvar?

type Category = 'dryck' | 'bröd' | 'mat';

type Product = {
  id: string;
  name: string;
  price: number;
  category: Category;
};

const products: readonly Product[] = [
  { id: 'kaffe', name: 'Kaffe', price: 39, category: 'dryck' },
  { id: 'bulle', name: 'Kanelbulle', price: 35, category: 'bröd' },
  { id: 'macka', name: 'Ostmacka', price: 59, category: 'mat' },
];

const formatPrice = (price: number): string => `${price} kr`;

const formatProduct = (product: Product): string =>
  `${product.name}: ${formatPrice(product.price)}`;

const cheap: Product[] = products.filter((product) => product.price < 40);
console.log('3.', cheap.map(formatProduct));
