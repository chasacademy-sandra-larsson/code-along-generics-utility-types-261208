// Del 3: En generisk fetch, och utility types på riktig data
//
// Vi hämtar produkter från DummyJSON, ett öppet test-API. Öppna https://dummyjson.com/products/1
// i webbläsaren. API:t skickar över 20 fält. Vi skriver bara de fält vi använder.

// export {} gör filen till en modul, så att namnen här inte krockar med de andra delarna.
export { };

const BASE_URL = 'https://dummyjson.com';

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

const fetchJson = async <T>(url: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`)
  }
  return response.json();
}

const productList = await fetchJson<ProductList>(`${BASE_URL}/products?limit=5`);
const product = await fetchJson<Product>(`${BASE_URL}/products/1`);

console.log("1. ", productList, product);


// 2. Pick: ta bara det du behöver
// TODO: skriv type ProductCard = Pick<Product, 'title' | 'price'>
//       och toCardText(card: ProductCard): string som ger till exempel "Mascara, 9.99 $".
// TODO: kör toCardText på listan från steg 1. Varför går det att skicka in en hel Product?
type ProductCard = Pick<Product, 'title' | 'price'>


// Funktion för att render produktkort
const cardToText = (card: ProductCard): string => `${card.title}, ${card.price}`;
console.log("2. ", productList.products.map(cardToText));



// 3. Omit: en ny produkt har inget id än
// TODO: skriv type NewProduct = Omit<Product, 'id'>
//       och createProduct(input: NewProduct): Promise<Product>, som skickar en POST till
//       `${API}/products/add` med fetchJson. Vilket id fick produkten?
//       Tips: { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }

type NewProduct = Omit<Product, 'id'>

const createProduct = (input: NewProduct): Promise<Product> =>
  fetchJson<Product>(`${BASE_URL}/products/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

const ipad = await createProduct({
  title: 'iPad',
  description: 'padda',
  category: 'electronics',
  price: 5000,
  stock: 20
})

console.log("3. ", ipad.id, ipad);

// 4. Partial: ändra bara några fält
// TODO: skriv type ProductUpdate = Partial<Omit<Product, 'id'>>
//       och updateProduct(id: number, changes: ProductUpdate): Promise<Product> med PATCH
//       till `${API}/products/${id}`. Ändra priset på produkt 1.
// TODO: prova updateProduct(1, { id: 5 }) och updateProduct(1, { price: '5' }). Vad säger TypeScript?

type ProductUpdate = Partial<Omit<Product, 'id'>>;

const updateProduct = (id: number, changes: ProductUpdate): Promise<Product> =>
  fetchJson<Product>(`${BASE_URL}/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  });

const cheaper = await updateProduct(1, { price: 5 });
console.log("4. ", cheaper.title, cheaper.price)


const deleteProduct = (id: number): Promise<Product> =>
  fetchJson<Product>(`${BASE_URL}/products/${id}`, {
    method: 'DELETE'
  });

const deletedProduct = await deleteProduct(1);
console.log("4. delete", deletedProduct);

// 5. Fundera: fetchJson litar på dig
// TODO: byt fetchJson<Product> mot fetchJson<string> i steg 1. Säger TypeScript något?
//       Vad händer när koden körs? (I morgon: unknown och type guards.)

