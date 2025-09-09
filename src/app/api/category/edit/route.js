import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import { verifyToken } from "@/app/utils/jwt";
import Category from "@/app/modals/Category";

export async function PUT(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const body = await req.json();

        const {
            id,
            name,
            description,
            parent,
            image
        } = body;

        const categoryData = await Category.findById(id);
        
        if (categoryData) {
            console.log("enter");
            
            categoryData.name = name || categoryData.name;
            categoryData.description = description || categoryData.description;
            categoryData.parent = parent || categoryData.parent;
            categoryData.image = image || categoryData.image;

            await categoryData.save();
            return new NextResponse(JSON.stringify({ status: 'success', message: "Category updated successfully" }), {status: 200});
        } else {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Selected category not found in database' }), { status: 404 });
        }
    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}