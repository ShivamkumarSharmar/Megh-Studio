import connectToDatabase from '@/app/lib/mongodb';
import { hashPassword } from '@/app/utils/auth';
import { NextResponse } from "next/server";
import User from "@/app/modals/User";
import { sendMail } from '@/app/lib/mailer';

export async function POST(req) {
  try {
    await connectToDatabase();
    const auth_req = await req.json()
    const { name, email, mobile, password, cpassword, userRole } = auth_req;
    const role = userRole ? 'admin' : 'user';
    if (!name || !email || !mobile || !password || !cpassword || !role) {
      return new NextResponse(JSON.stringify({ status: 'error', message: 'All fields are required.' }), { status: 400 });
    }

    if (password !== cpassword) {
      return new NextResponse(JSON.stringify({ status: "error", message: 'Please check password' }), { status: 400 });
    }

    const secure_password = await hashPassword(password);
    const mailOptions = {
      to: email,
      subject: "Account Created",
      text: `Hello ${name}, <br> Your account created at ${process.env.SITE_URL}`,
    };

    await sendMail(mailOptions);
    const newUser = new User({ name, email, mobile, role, secure_password });
    await newUser.save();

    return new NextResponse(JSON.stringify({ status: 'success', message: 'New user created successfully' }), { status: 200 });
  } catch (error) {
    return new NextResponse(JSON.stringify({ status: 'error', message: error.message }), { status: 500 });
  }
}
