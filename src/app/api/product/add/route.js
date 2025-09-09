import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import Product from "@/app/modals/Product";
import { verifyToken } from "@/app/utils/jwt";

export async function POST(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const body = await req.json();

        const {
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

        // Validate variants structure
        if (variable && (!Array.isArray(variants) || variants.length === 0)) {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Variants are required for variable products.' }), { status: 400 });
        }

        // Optional: Validate each variant and its values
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
        if(variable){
            const product = new Product({
                name,
                description,
                price,
                category,
                stock,
                images,
                sku: sku.toLowerCase(),
                variable,
                variants
            });
            await product.save();
        } else {
            const product = new Product({
                name,
                description,
                price,
                category,
                stock,
                images,
                sku
            });
            await product.save();
        }
        

        return new NextResponse(JSON.stringify({ status: 'success', message: 'Product added successfully' }), { status: 200 });

    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}