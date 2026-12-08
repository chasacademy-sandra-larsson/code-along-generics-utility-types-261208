// Del 3: En generisk fetch, och utility types på riktig data
//
// Vi hämtar produkter från DummyJSON, ett öppet test-API. Öppna https://dummyjson.com/products/1
// i webbläsaren. API:t skickar över 20 fält. Vi skriver bara de fält vi använder.

// export {} gör filen till en modul, så att namnen här inte krockar med de andra delarna.
export { };

const API = 'https://dummyjson.com';

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
}

// Svaret från /products är ett objekt med listan i fältet products.
export interface ProductList {
  products: Product[];
  total: number;
}

// 1. En generisk fetch: du säger vilken typ du väntar dig
// TODO: skriv const fetchJson = async <T>(url: string, options?: RequestInit): Promise<T>
//       som kastar ett fel om response.ok är false och annars returnerar response.json().
// TODO: hämta en produkt med fetchJson<Product>(`${API}/products/1`) och hovra över resultatet.
// TODO: hämta fem produkter med fetchJson<ProductList>(`${API}/products?limit=5`).

// 2. Pick: ta bara det du behöver
// TODO: skriv type ProductCard = Pick<Product, 'title' | 'price'>
//       och toCardText(card: ProductCard): string som ger till exempel "Mascara, 9.99 $".
// TODO: kör toCardText på listan från steg 1. Varför går det att skicka in en hel Product?

// 3. Omit: en ny produkt har inget id än
// TODO: skriv type NewProduct = Omit<Product, 'id'>
//       och createProduct(input: NewProduct): Promise<Product>, som skickar en POST till
//       `${API}/products/add` med fetchJson. Vilket id fick produkten?
//       Tips: { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }

// 4. Partial: ändra bara några fält
// TODO: skriv type ProductUpdate = Partial<Omit<Product, 'id'>>
//       och updateProduct(id: number, changes: ProductUpdate): Promise<Product> med PATCH
//       till `${API}/products/${id}`. Ändra priset på produkt 1.
// TODO: prova updateProduct(1, { id: 5 }) och updateProduct(1, { price: '5' }). Vad säger TypeScript?

// 5. Fundera: fetchJson litar på dig
// TODO: byt fetchJson<Product> mot fetchJson<string> i steg 1. Säger TypeScript något?
//       Vad händer när koden körs? (I morgon: unknown och type guards.)
console.log(API);
