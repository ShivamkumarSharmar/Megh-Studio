"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import Input from "../../UIComponent/Input/input";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import LoaderCard from "../../Loader/loader";

export default function ResetPassword() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showCPassword, setShowCPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!token) {
      toast.error("Invalid or missing reset token.");
    }
  }, [token]);

  const initialValues = {
    password: "",
    cpassword: "",
  };

  const validationSchema = Yup.object({
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Required"),
    cpassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    if (!token) {
      toast.error("Reset token is missing");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, token }),
      });

      const data = await response.json();

      if (response.ok && data.status === "success") {
        toast.success(data.message);
        resetForm();
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen py-10 flex items-center justify-center bg-[#f8f4f1] px-4">
      <Toaster position="top-right" />
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Reset Password
        </h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              {/* Password */}
              <div className="relative">
                <Input
                  label="New Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.password}
                  touched={touched.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[36px] text-base text-gray-500 cursor-pointer"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <Input
                  label="Confirm Password"
                  name="cpassword"
                  type={showCPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  value={values.cpassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.cpassword}
                  touched={touched.cpassword}
                />
                <button
                  type="button"
                  onClick={() => setShowCPassword(!showCPassword)}
                  className="absolute right-3 top-[36px] text-base text-gray-500 cursor-pointer"
                >
                  {showCPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              {/* Submit Button */}
              <div className="mt-6">
                {isSubmitting && <LoaderCard />}  
                <button
                  type="submit"
                  disabled={isSubmitting}  
                  className="w-full bg-[#eee5de] text-gray-800 py-2 rounded-md hover:bg-[#e2d9d1] disabled:opacity-60 cursor-pointer"
                >
                  Reset Password
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

