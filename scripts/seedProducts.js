import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../database/db.js";
import Product from "../model/Product.js";

dotenv.config();

connectDB();

const categories = [
    "electronics","fashion","grocery", "books", "beauty", "sports"
];

const seedProducts = async () =>{
    try {
        await Product.deleteMany();
        console.log("Old products deleted");

        const totalProducts = 200000;
        const batchSize = 5000;

        for( i=0; i< totalProducts; i+=batchSize){
            const products = [];

            for(j=i; j<i+batchSize && j< totalProducts; j++){
                const date = new Date(Date.now() - j * 1000);

                products.push({
                    pName : `Product ${j+1}`,
                    pCategory: categories[j % categories.length],
                    pPrice: Math.floor(Math.random()* 10000) + 100,
                    createdAt : date,
                    updatedAt: date,
                });
            }
            await Product.insertMany(products);
            console.log(`Inserted ${Math.min(i+batchSize, totalProducts)} products`);
            
        }
        console.log("Seed Completed Successfully");
        process.exit(0)
        
        
    } catch (error) {
        console.error("Seed failed: ", error.message);
        process.exit(1);
    }
};

seedProducts()

