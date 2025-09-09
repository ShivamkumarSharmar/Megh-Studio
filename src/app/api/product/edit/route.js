import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import Product from "@/app/modals/Product";
import { verifyToken } from "@/app/utils/jwt";

export async function PUT(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const body = await req.json();

        const {
            id,
            name,
            description,
            price,
            category,
            stock,
            images,
            sku,
            variable,
            variants
        } = body;

        const productData = await Product.findById(id);
        
        if (productData) {
            if (Array.isArray(variants)) {
                for (const variant of variants) {
                    if (!variant.name || !Array.isArray(variant.values)) {
                        return new NextResponse(JSON.stringify({ status: 'error', message: 'Each variant must have a variant type and variant name.' }), { status: 400 });
                    }
                    for (const value of variant.values) {
                        if (!value.value) {
                            return new NextResponse(JSON.stringify({ status: 'error', message: 'Each variant value must have value' }), { status: 400 });
                        }
                    }
                }
            } 
            if (variable) {   
                productData.name = name || productData.name;
                productData.description = description || productData.description;
                productData.price = price || productData.price;
                productData.category = category || productData.category;
                productData.stock = stock || productData.stock;
                productData.images = images || productData.images;
                productData.sku = sku.toLowerCase() || productData.sku;
                productData.variable = variable || productData.variable;
                productData.variants = variants || productData.variants;
                await productData.save();
            } else {
                productData.name = name || productData.name;
                productData.description = description || productData.description;
                productData.price = price || productData.price;
                productData.category = category || productData.category;
                productData.stock = stock || productData.stock;
                productData.images = images || productData.images;
                productData.sku = sku.toLowerCase() || productData.sku;
                productData.variable = false;
                productData.variants = [];
                await productData.save();
            }
        
            return new NextResponse(JSON.stringify({ status: 'success', message: "Product updated successfully" }), {status: 200});
        } else {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Selected product not found in database' }), { status: 404 });
        }

    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}