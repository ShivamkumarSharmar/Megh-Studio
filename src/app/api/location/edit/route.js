import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import User from "@/app/modals/User";
import { verifyToken } from "@/app/utils/jwt";

export async function PUT(req) {
    try {
        await verifyToken();
        await connectToDatabase();
        const loc_req = await req.json();
        const { 
            email, 
            id, 
            country,   // ✅ added this
            countryName, 
            state, 
            stateName, 
            city, 
            cityName, 
            address1, 
            address2, 
            pincode, 
            default: isDefault 
        } = loc_req;

        if (!email || !id) {
            return new NextResponse(JSON.stringify({
                status: 'error',
                message: 'Missing required fields: email, id'
            }), { status: 400 });
        }

        const userLoc = await User.findOne({ email: email });
        if (!userLoc) {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'User not found' }), { status: 410 });
        }

        const locIndex = userLoc.location.findIndex(loc => loc.id === id);
        if (locIndex === -1) {
            return new NextResponse(JSON.stringify({ status: 'error', message: "Location not found" }), { status: 410 });
        }

        // Use old values if new ones are missing
        const oldLoc = userLoc.location[locIndex];
        if (isDefault) {
            userLoc.location.forEach(loc => {
                loc.default = false;
            });
        }

        userLoc.location[locIndex] = {
            ...oldLoc,
            country: country || oldLoc.country,
            countryName: countryName || oldLoc.countryName,
            state: state || oldLoc.state,
            stateName: stateName || oldLoc.stateName,
            city: city || oldLoc.city,
            cityName: cityName || oldLoc.cityName,
            address1: address1 || oldLoc.address1,
            address2: address2 !== undefined ? address2 : oldLoc.address2,
            pincode: pincode !== undefined ? pincode : oldLoc.pincode,
            default: isDefault !== undefined ? isDefault : oldLoc.default
        };

        await userLoc.save();
        return new NextResponse(JSON.stringify({ status: 'success', message: 'Location updated successfully' }), { status: 200 });

    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}
