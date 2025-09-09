import connectToDatabase from "@/app/lib/mongodb";
import Product from "@/app/modals/Product";
import ProductVariants from "@/app/modals/ProductVariants";
import { verifyToken } from "@/app/utils/jwt";
import { NextResponse } from "next/server";


export async function GET(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");
        if (!id) {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Product ID is required' }), { status: 400 });
        }
        const productData = await Product.findById(id);
        if (!productData) {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Product not found' }), { status: 404 });
        }
        const productVariantsData = await ProductVariants.find({ parentProudct: id });
      
        return new NextResponse(JSON.stringify({ status: 'success', message: "Products variants get seccussfully", data: productVariantsData }), { status: 200});
    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}