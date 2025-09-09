import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import Product from "@/app/modals/Product";

export async function GET() {
    try {
        await connectToDatabase();
        const productData = await Product.find();
        return new NextResponse(JSON.stringify({ status: 'success', message: "Products get seccussfully", data: productData }), { status: 200});
    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}