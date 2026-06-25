import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        pName:{
            type:String, required:true,
        },
        pCategory:{
            type:String, required:true,
        },
        pPrice:{
            type:Number, required:true,
        },
    },
    {
        timestamps:true,
    }
);

productSchema.index({createdAt:-1, _id:-1});
productSchema.index({pCategory:1, createdAt:-1, _id:-1});

const Product = mongoose.model("Product", productSchema);

export default Product;