import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import User from "@/app/modals/User";
import { verifyToken } from "@/app/utils/jwt";
export async function DELETE(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const loc_req = await req.json();
        const { email, id } = loc_req;

        const userLoc = await User.findOne({ email: email });
        if (!userLoc) {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'User not found' }), { status: 410 });
        }

        const locIndex = userLoc.location.findIndex(loc => loc.id === id);
        if (locIndex === -1) {
            return new NextResponse(JSON.stringify({ status: 'error', message: "Location not found" }), { status: 410 });
        }

        userLoc.location.splice(locIndex, 1);

        await userLoc.save();
        return new NextResponse(JSON.stringify({ status: 'success', message: 'Location deleted successfully' }), { status: 200 });

    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}