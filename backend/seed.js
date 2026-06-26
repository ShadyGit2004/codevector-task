require("dotenv").config()
const connectDb = require("./config/db.config")
const Product = require("./models/product.js")

const categories = [
  "Electronics",
  "Books",
  "Clothing",
  "Sports",
  "Home",
];

connectDb(process.env.MONGO_DB_URL)

async function seed() {
  await Product.deleteMany({});

  const batchSize = 5000;

  for (let i = 0; i < 200000; i += batchSize) {
    const products = [];

    for (let j = 0; j < batchSize; j++) {
      products.push({
        name: `Product ${i + j}`,
        category:
          categories[Math.floor(Math.random() * categories.length)],
        price: Math.floor(Math.random() * 10000),
      });
    }

    await Product.insertMany(products);

    console.log(`Inserted ${i + batchSize}`);
  }

  console.log("Done");
  process.exit();
}

seed()