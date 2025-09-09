import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import User from "@/app/modals/User";
import { comparePassword } from "@/app/utils/auth";
import { signToken } from "@/app/utils/jwt";
export async function POST(req){
    try{
        await connectToDatabase();
        const auth_req = await req.json();
        const { email, password } = auth_req;

        const fetchEmail = await User.findOne({ email: email });      
    

        if(fetchEmail){
           const matchPassword = await comparePassword(password, fetchEmail.secure_password);
           if(matchPassword){
                const tokenData = await {id: fetchEmail._id, email: fetchEmail.email, name: fetchEmail.name };
                const token = await signToken(tokenData);
                return new NextResponse(JSON.stringify({ status: 'success', message: 'User logged in successfully', token: token }), { status: 200 });
           }else{
                return new NextResponse(JSON.stringify({ status: 'error', message: 'Password not match' }), { status: 404 });
           }
        }else{
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Incorrect email address' }), { status: 404 });
        }

    }catch(error){
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}