import records from "../content/products.json";
export const products = records;
export const binders = products.filter(product => product.category === "binders");
export const etsyShop = "https://www.etsy.com/shop/BeansandBedlamPetCo";
export const getProduct = (id: string) => products.find(product => product.id === id);
