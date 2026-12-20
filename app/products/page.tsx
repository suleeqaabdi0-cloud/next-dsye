type Product = {
  id: number;
  title: string;
};

type ProductsResponse = {
  products: Product[];
};

export default async function ProductsPage() {
  const response = await fetch(
    "https://dummyjson.com/products"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: ProductsResponse = await response.json();

  const products = data.products.slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow">

        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Products List
        </h1>

        <ul className="space-y-3">
          {products.map((product) => (
            <li
              key={product.id}
              className="rounded-lg bg-blue-50 p-4 font-medium text-gray-800"
            >
              {product.title}
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}