# Database Seeding

This directory contains the database seed file for populating the database with initial data.

## Seed File

The `seed.ts` file contains product data based on the frontend components, including:

- Iridium Everywhere 150
- Iridium Global 150  
- Iridium GO! Exec Unlimited
- Iridium Everywhere Duo 300
- Iridium Global Duo 300

## Running the Seed

To populate the database with seed data, run:

```bash
npm run db:seed
```

Or using Prisma directly:

```bash
npx prisma db seed
```

## Seed Data Structure

Each product includes:
- `name`: Product title
- `description`: Product description
- `price`: Product price (Float)
- `stock`: Available stock quantity
- `imageUrl`: Product image URL (optional)

## Notes

- The seed file will clear existing products before inserting new ones
- Make sure your database is set up and migrations are applied before running the seed
- The seed file uses the Prisma client to interact with the database
