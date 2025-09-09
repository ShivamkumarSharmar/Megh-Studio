import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import { verifyToken } from "@/app/utils/jwt";
import Product from "@/app/modals/Product";
import ProductVariants from "@/app/modals/ProductVariants";

export async function POST(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const body = await req.json();
        const {
            id
        } = body;
        const productData = await Product.findById(id);
        
        if (productData) {
            if(productData.variable) {
                const combinations = getCombinations(productData.variants);
                const docsToInsert = combinations.map(combo => {
                const name = Object.values(combo).join('-');
                return {
                    name,
                    sku: `${productData.sku}-${name.toLowerCase()}`,
                    stock: 0,
                    parentProduct: productData._id,
                };
                });

                await ProductVariants.insertMany(docsToInsert);
                return new NextResponse(JSON.stringify({ status: 'success', message: `Product variants generate successfully` }), { status: 200});
            }
            else{
                return new NextResponse(JSON.stringify({ status: 'success', message: "Product not a variable product." }), { status: 400});
            }
        } else {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Selected product not found in database' }), { status: 404 });
        }
    } catch(error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}