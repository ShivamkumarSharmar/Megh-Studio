"use client";

import { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import toast, { Toaster } from "react-hot-toast";
import Input from "../../UIComponent/Input/input";
import Link from "next/link";
import LoaderCard from "../../Loader/loader";

export default function ForgotPassword() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues = {
    email: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email address").required("Required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (response.ok && data.status === "success") {
        toast.success(data.message);
        resetForm();
      } else {
        toast.error(data.message || "Something went wrong");
      }
      console.log("Responce Data:", data); 
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen py-10 flex items-center justify-center bg-[#f8f4f1] px-4">
      <Toaster position="top-right" />
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Forgot Password
        </h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.email}
                touched={touched.email}
              />

              <div className="mt-6">
                {isSubmitting && <LoaderCard />}
                <button
                  type="submit"
                  className="w-full bg-[#eee5de] text-gray-800 py-2 rounded-md hover:bg-[#e2d9d1] disabled:opacity-60 cursor-pointer" 
                >
                  Send Reset Link
                </button>
              </div>
              {/* Back to login */}
              <div className="text-sm text-gray-800 text-center mt-3">
                <Link href="/login" className="underline hover:text-black">
                  Back to login
                </Link>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
