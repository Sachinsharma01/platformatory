// Product data mapping for navigation
export const products = [
  {
    id: 1,
    name: "Iridium Everywhere 150",
    description: "Robust connectivity in varying conditions, when reliability & secure access are needed most.",
    price: 99.95,
    originalPrice: 1490.00,
    savings: 1395.00,
    savingsPercent: 94,
    stock: 50,
    imageUrl: "/images/iridium-everywhere-150.jpg",
    sku: "IE150",
    tags: ["Iridium", "Satellite Terminals"],
    productType: "phone" as const
  },
  {
    id: 2,
    name: "Iridium Global 150",
    description: "Most durable & reliable connectivity with an emergency SOS, for secure & critical communication.",
    price: 999.00,
    originalPrice: 1595.00,
    savings: 596.00,
    savingsPercent: 37,
    stock: 30,
    imageUrl: "/images/iridium-global-150.jpg",
    sku: "IG150",
    tags: ["Iridium", "Satellite Terminals"],
    productType: "phone" as const
  },
  {
    id: 3,
    name: "Iridium GO! Exec Unlimited",
    description: "Portable satellite Wi-Fi hotspot with unlimited data, global voice, and messaging for uninterrupted off-grid connectivity.",
    price: 1399.00,
    originalPrice: 1849.00,
    savings: 450.00,
    savingsPercent: 24,
    stock: 25,
    imageUrl: "/images/iridium-go-exec.jpg",
    sku: "GEKT2101",
    tags: ["Iridium", "Satellite Terminals"],
    productType: "hotspot" as const
  },
  {
    id: 4,
    name: "Iridium Everywhere Duo 300",
    description: "Reliable, secure communication for two, designed to withstand tough & varied conditions.",
    price: 189.95,
    originalPrice: 2979.00,
    savings: 2790.00,
    savingsPercent: 94,
    stock: 40,
    imageUrl: "/images/iridium-everywhere-duo-300.jpg",
    sku: "IED300",
    tags: ["Iridium", "Satellite Terminals"],
    productType: "duo" as const
  },
  {
    id: 5,
    name: "Iridium Global Duo 300",
    description: "Durable and secure, providing most reliable connectivity & emergency support for two.",
    price: 1999.00,
    originalPrice: 3190.00,
    savings: 1191.00,
    savingsPercent: 37,
    stock: 20,
    imageUrl: "/images/iridium-global-duo-300.jpg",
    sku: "IGD300",
    tags: ["Iridium", "Satellite Terminals"],
    productType: "duo" as const
  }
];

export const getProductById = (id: number) => {
  return products.find(product => product.id === id);
};
