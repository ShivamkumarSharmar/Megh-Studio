import connectToDatabase from "@/app/lib/mongodb";
import Product from "@/app/modals/Product";
import ProductVariants from "@/app/modals/ProductVariants";
import { verifyToken } from "@/app/utils/jwt";
import { NextResponse } from "next/server";


export async function DELETE(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const body = await req.json();
        const {
            id
        } = body;

        if (!id) {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Product ID is required' }), { status: 400 });
        }
        const productData = await Product.findById(id);

        if (!productData) {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Product not found' }), { status: 404 });
        }
        await ProductVariants.deleteMany({ parentProduct: id });

        return new NextResponse(JSON.stringify({ status: 'success', message: "Products variants deleted seccussfully" }), { status: 200});
    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}