import connectToDatabase from "@/app/lib/mongodb";
import Category from "@/app/modals/Category";
import { verifyToken } from "@/app/utils/jwt";
import { NextResponse } from "next/server";


export async function DELETE(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const { id } = await req.json();

        const categoryData = await Category.findById(id);

        if (categoryData) {
            await Category.findByIdAndDelete(id);
            return new NextResponse(JSON.stringify({ status: 'success', message: "Category deleted successfully" }), { status: 200});
        } else {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Selected category not found in database' }), { status: 404 });
        }
    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}