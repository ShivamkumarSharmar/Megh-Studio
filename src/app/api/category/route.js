import connectToDatabase from "@/app/lib/mongodb";
import Category from "@/app/modals/Category";
import { NextResponse } from "next/server";


export async function GET() {
    try {
        await connectToDatabase();
        const categoryData = await Category.find();
        return new NextResponse(JSON.stringify({ status: 'success', message: "Categories get seccussfully", data: categoryData }), { status: 200});
    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}