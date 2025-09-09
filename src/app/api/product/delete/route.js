import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import Product from "@/app/modals/Product";
import { verifyToken } from "@/app/utils/jwt";

export async function DELETE(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const { id } = await req.json();

        const productData = await Product.findById(id);

        if (productData) {
            await Product.findByIdAndDelete(id);
            return new NextResponse(JSON.stringify({ status: 'success', message: "Product deleted successfully" }), { status: 200});
        } else {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Selected product not found in database' }), { status: 404 });
        }
    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}