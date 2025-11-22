// // utility

// type Product = {
//     id: number;
//     name: string;
//     price: string;
//     stock: string;
//     color?: string
// }


// type  ProductSummary = Pick<Product, 'id' | 'name' | 'price'>;

// type ProductWithoutStock = Omit<Product, "stock" | "color" >;

// type ProductWithColor = Required<Product>;

// const Product: ProductWithColor = {
//     id: 222,
//     name: 'mouse',
//     price: '23',
//     stock: '22',
//     color: 'red'
// }

// type OptionalProduct = Partial<Product>

// type ProductReadOnly = Readonly<Product>

// const emptyObj : Record<string, unknown> = {}

// const product1 = {
//     id: 222,
//     name: "mouse",
//     price: "30",
// }