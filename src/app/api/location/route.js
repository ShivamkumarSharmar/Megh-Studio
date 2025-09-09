import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import User from "@/app/modals/User";

export async function GET(req) {
    try {
        await connectToDatabase();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get("email");

        if (!email) {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Email is required' }), { status: 400 });
        }

        const userLoc = await User.findOne({ email: email });
        if (!userLoc) {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'User not found' }), { status: 410 });
        }

        return new NextResponse(JSON.stringify({ status: 'success', data: userLoc.location, message: 'Location get successfully' }), { status: 200 });

    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}