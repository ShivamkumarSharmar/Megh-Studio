import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import User from "@/app/modals/User";
import { verifyToken } from "@/app/utils/jwt";
export async function POST(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const loc_req = await req.json();
        const { email, country, countryName, state, stateName, city, cityName, address1, address2, pincode, default: isDefault } = loc_req;

        const userLoc = await User.findOne({ email: email });
        if (!userLoc) {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'User not found' }), { status: 410 });
        }

        if (!Array.isArray(userLoc.location)) {
            userLoc.location = [];
        }

        if (isDefault) {
            userLoc.location.forEach(loc => {
                loc.default = false;
            });
        }

        userLoc.location.push({
            country,
            countryName,
            state,
            stateName,
            city,
            cityName,
            address1,
            address2,
            pincode,
            default: isDefault
        });

        await userLoc.save();
        return new NextResponse(JSON.stringify({ status: 'success', message: 'Location added successfully' }), { status: 200 });

    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}