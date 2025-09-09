import connectToDatabase from "@/app/lib/mongodb";
import User from "@/app/modals/User";
import { hashPassword } from "@/app/utils/auth";
import { verifyToken } from "@/app/utils/jwt";
import { NextResponse } from "next/server";

export async function POST(req) {
    
    try {
        await verifyToken();
        await connectToDatabase();
        const update_profile = await req.json();
        const { email, name, password, cpassword, mobile } = update_profile;

        const fetchEmail = await User.findOne({ email: email });
        
        if (fetchEmail) {
            if(password){
                if (password !== cpassword) {
                    return new NextResponse(JSON.stringify({ status: "error", message: 'Please check password' }), { status: 400 });
                } else {
                    const secure_password = await hashPassword(password);
                    fetchEmail.secure_password = secure_password;
                }
            }
            fetchEmail.name = name || fetchEmail.name;
            fetchEmail.mobile = mobile || fetchEmail.mobile;
            await fetchEmail.save();
            return new NextResponse(JSON.stringify({ status: 'success', message: 'Profile updated successfully' }), { status: 200 });
        }else{
            return new NextResponse(JSON.stringify({ status: 'success', message: 'User not available' }), { status: 200 });
        }
    } catch (error) {
        return new NextResponse(JSON.stringify({ status: "error", message: error.message }), { status: 400 });
    }
}