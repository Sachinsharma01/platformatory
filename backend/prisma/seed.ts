import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Clear existing products
  await prisma.product.deleteMany()
  console.log('🗑️  Cleared existing products')

  // Create products based on frontend data
  const products = [
    {
      name: "Iridium Everywhere 150",
      description: "Robust connectivity in varying conditions, when reliability & secure access are needed most.",
      price: 99.95,
      stock: 50,
      imageUrl: "/images/iridium-everywhere-150.jpg"
    },
    {
      name: "Iridium Global 150",
      description: "Most durable & reliable connectivity with an emergency SOS, for secure & critical communication.",
      price: 999.00, // One-time cost
      stock: 30,
      imageUrl: "/images/iridium-global-150.jpg"
    },
    {
      name: "Iridium GO! Exec Unlimited",
      description: "Portable satellite Wi-Fi hotspot with unlimited data, global voice, and messaging for uninterrupted off-grid connectivity.",
      price: 1399.00, // One-time cost
      stock: 25,
      imageUrl: "/images/iridium-go-exec.jpg"
    },
    {
      name: "Iridium Everywhere Duo 300",
      description: "Reliable, secure communication for two, designed to withstand tough & varied conditions.",
      price: 189.95,
      stock: 40,
      imageUrl: "/images/iridium-everywhere-duo-300.jpg"
    },
    {
      name: "Iridium Global Duo 300",
      description: "Durable and secure, providing most reliable connectivity & emergency support for two.",
      price: 1999.00, // One-time cost
      stock: 20,
      imageUrl: "/images/iridium-global-duo-300.jpg"
    }
  ]

  // Insert products
  for (const product of products) {
    await prisma.product.create({
      data: product
    })
    console.log(`✅ Created product: ${product.name}`)
  }

  console.log('🎉 Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
