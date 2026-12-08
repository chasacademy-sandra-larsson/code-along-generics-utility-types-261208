// Del 2: Utility types. Typer som skapas ur andra typer.

// export {} gör filen till en modul, så att namnen här inte krockar med de andra delarna.
export { };

type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
};


const latte: Product = {
  id: 'latte',
  name: 'Latte',
  price: 49,
  description: 'Espresso med varm mjölk',
};

// 1. Partial<T>: alla fält blir valfria
// TODO: skriv updateProduct(product: Product, changes: Partial<Product>): Product
//       som returnerar { ...product, ...changes }. Ändra priset på latte till 52.
// TODO: byt Partial<Product> mot Product. Vad säger TypeScript nu?
const updateProduct = (product: Product, changes: Partial<Product>): Product => ({
  ...product,
  ...changes
});
console.log("1. ", updateProduct(latte, { price: 52 }))

// 2. Pick<T, K>: bara några fält
// TODO: skriv type ProductCard = Pick<Product, 'name' | 'price'>.
//       Skapa ett kort med namn och pris från latte. Prova att lägga till description.
type ProductCard = Pick<Product, "name" | "price">;
const productCard: ProductCard = { name: 'coca-cola', price: 20 }
console.log("2. ", productCard);

// 3. Omit<T, K>: alla fält utom några
// TODO: en ny produkt har inget id än. Skriv type NewProduct = Omit<Product, 'id'>
//       och skapa ett te. Prova att lägga till ett id.
type NewProduct = Omit<Product, 'id'>;
const newProduct: NewProduct = {
  name: 'Macciatho',
  price: 49,
  description: 'Espresso med lite mjölk',
};
console.log("3. ", newProduct);

// 4. Readonly<T>: inget får ändras
// TODO: skriv const frozen: Readonly<Product> = latte och försök ändra priset.
const frozen: Readonly<Product> = latte;
//frozen.price = 10;
console.log("4. ",)

// 5. Record<K, V>: ett objekt där du bestämmer nycklarna
// TODO: skriv type Size = 'small' | 'large' och const sizePrices: Record<Size, number>
//       med ett pris per storlek. Ta bort large. Vad säger TypeScript?

type Size = "small" | "large";

const sizePrices: Record<Size, number> = {
  small: 39,
  large: 50
}

console.log("5. ", sizePrices.large, sizePrices.small);

