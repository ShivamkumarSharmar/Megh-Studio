import Category from "@/app/modals/Category";
import { NextResponse } from "next/server";
import connectToDatabase from "@/app/lib/mongodb";
import { verifyToken } from "@/app/utils/jwt";

export async function POST(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const body = await req.json();
        const {
            name,
            description,
            parent,
            image,
        } = body;

        const category = new Category({
            name,
            description,
            parent,
            image,
        });
        await category.save();

        return new NextResponse(JSON.stringify({ status: 'success', message: 'New category created successfully' }), { status: 200 });
    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}