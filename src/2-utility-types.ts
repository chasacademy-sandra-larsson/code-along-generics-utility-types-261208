// Del 2: Utility types. Typer som skapas ur andra typer.

// export {} gör filen till en modul, så att namnen här inte krockar med de andra delarna.
export {};

type Product = {
  id: string;
  name: string;
  price: number;
  category: 'dryck' | 'bröd' | 'mat';
  description: string;
};

const latte: Product = {
  id: 'latte',
  name: 'Latte',
  price: 49,
  category: 'dryck',
  description: 'Espresso med varm mjölk',
};

// 1. Partial<T>
// TODO: skriv updateProduct(product: Product, changes: Partial<Product>): Product.
//       Ändra priset på latte. Varför passar Partial här?

// 2. Pick<T, K>
// TODO: skriv type ProductCard = Pick<Product, 'name' | 'price'> och en funktion toCard.

// 3. Omit<T, K>
// TODO: en ny produkt har inget id än. Skriv type NewProduct = Omit<Product, 'id'>
//       och createProduct(input: NewProduct): Product som hittar på ett id.

// 4. Record<K, V>
// TODO: skriv const categoryLabels: Record<Product['category'], string> med en text per kategori.
//       Ta bort en av nycklarna. Vad säger TypeScript?

// 5. Readonly<T>
// TODO: skriv const frozen: Readonly<Product> = latte och försök ändra priset.

// 6. Kombinera dem
// TODO: skriv type ProductUpdate = allt utom id, och allt valfritt.
console.log(latte);

// 7. Intersections: & sätter ihop typer. En union är det ena ELLER det andra, en intersection
//    är det ena OCH det andra.
export type WithTimestamps = { createdAt: Date; updatedAt: Date };
// TODO: skriv type SavedProduct = Product & WithTimestamps och skapa en SavedProduct av latte.
//       Vad händer om du glömmer createdAt?
// TODO: jämför med interface SavedProduct extends Product, WithTimestamps {}. Vilken är lättast att läsa?
