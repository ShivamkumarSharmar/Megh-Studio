import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import User from "@/app/modals/User";
import { hashPassword } from "@/app/utils/auth";
export async function POST(req) {
    try {
        await connectToDatabase();
        const auth_req = await req.json();
        const { token, password, cpassword } = auth_req;
        
        const resetUser = await User.findOne({ resetPasswordToken: token });
        
        const expireAt = resetUser.resetPasswordTokenExpireAt;

        if (expireAt && new Date() < new Date(expireAt)){
            if (resetUser) {
                if (password !== cpassword) {
                    return new NextResponse(JSON.stringify({ status: "error", message: 'Please check password' }), { status: 400 });
                }
                const secure_password = await hashPassword(password);
                if (secure_password) {
                    resetUser.secure_password = secure_password;
                    resetUser.resetPasswordToken = "";
                    resetUser.resetPasswordTokenCreatedAt = "";
                    resetUser.resetPasswordTokenExpireAt = "";
                    await resetUser.save();
                    return new NextResponse(JSON.stringify({ status: 'success', message: 'Password updated successfully' }), { status: 200 });
                } else {
                    return new NextResponse(JSON.stringify({ status: 'error', message: 'Password not match' }), { status: 500 });
                }
            } else {
                return new NextResponse(JSON.stringify({ status: 'error', message: 'Incorrect Password Reset Token' }), { status: 400 });
            }
        } else {
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Password Reset Token Expired' }), { status: 410 });
        }

    } catch (error) {
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}