import connectToDatabase from "@/app/lib/mongodb";
import { NextResponse } from "next/server";
import User from "@/app/modals/User";
import { sendMail } from "@/app/lib/mailer";
import { genrateResetPasswordToken } from "@/app/utils/auth";
export async function POST(req){
    try{
        await connectToDatabase();
        const auth_req = await req.json();
        const { email } = auth_req;
        console.log("Email:", email);
        
        const fetchEmail = await User.findOne({ email: email });  
        if(fetchEmail){
            const { resetPasswordToken, resetPasswordTokenCreatedAt, resetPasswordTokenExpireAt } = await genrateResetPasswordToken();
            
            const resetLink = `${process.env.SITE_URL}reset-password?token=${resetPasswordToken}`;
            const mailOptions = {
                to: email,
                subject: "Password Reset Request",
                text: `You requested a password reset. Please use the following link to reset your password: ${resetLink}\n\nThis link will expire in 1 hour.`,
            };
           
            const mailStatus = await sendMail(mailOptions);
            if(mailStatus){
                fetchEmail.resetPasswordToken = resetPasswordToken;
                fetchEmail.resetPasswordTokenCreatedAt = resetPasswordTokenCreatedAt;
                fetchEmail.resetPasswordTokenExpireAt = resetPasswordTokenExpireAt;
                await fetchEmail.save();
                return new NextResponse(JSON.stringify({ status: 'success', message: `Password reset link send on ${email}.`}), { status: 200 });
            }else{
                return new NextResponse(JSON.stringify({ status: 'error', message: `Somthing went worng.`}), { status: 500 });
            }
        }else{
            return new NextResponse(JSON.stringify({ status: 'error', message: 'Incorrect email address' }), { status: 404 });
        }

    }catch(error){
        return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
    }
}