"use client";

import { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import Input from "../../UIComponent/Input/input";
import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import LoaderCard from "../../Loader/loader";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [ConfirmshowPassword, setConfirmShowPassword] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);   
  const router = useRouter();

  const initialValues = {
    name: "",
    email: "",
    mobile: "",
    password: "",
    cpassword: "",
    remember: false,
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    mobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Mobile must be 10 digits")
      .required("Required"),
    password: Yup.string()
      .required("Required")
      .min(8, "Must be at least 8 characters")
      .matches(/[A-Z]/, "Must contain an uppercase letter")
      .matches(/[a-z]/, "Must contain a lowercase letter")
      .matches(/\d/, "Must contain a number")
      .matches(/[@$!%*#?&^_-]/, "Must contain a special character"),
    cpassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm your password"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (response.ok) {
        setShowToast(true);
        toast.success("User registered successfully");
        resetForm();
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        toast.error(data.message || "Registration failed");
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
    setIsSubmitting(false)
    console.log("Values:", values);
  };

  return (
    <div className="min-h-screen py-6 py-10 flex items-center justify-center bg-[#f8f4f1] px-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Register</h2>
        
        {showToast && <Toaster position="top-right" />}
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <Input
                label="Full Name"
                name="name"
                type="text"
                placeholder="Enter Full Name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.name}
                touched={touched.name}
              />

              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="Enter Email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.email}
                touched={touched.email}
              />

              <Input
                label="Mobile Number"
                name="mobile"
                type="text"
                placeholder="Enter Mobile"
                value={values.mobile}
                onChange={(e) => {
                  const onlyNums = e.target.value.replace(/\D/g, ""); // only digits
                  handleChange({
                    target: {
                      name: "mobile",
                      value: onlyNums,
                    },
                  });
                }}
                onBlur={handleBlur}
                error={errors.mobile}
                touched={touched.mobile}
                maxLength={10}
              />

              <div className="relative">
                <Input
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter Password"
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
              <div className="relative">
                <Input
                  label="Confirm Password"
                  name="cpassword"
                  type={ConfirmshowPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={values.cpassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.cpassword}
                  touched={touched.cpassword}
                />
                <button
                  type="button"
                  onClick={() => setConfirmShowPassword(!ConfirmshowPassword)}
                  className="absolute right-3 top-[36px] text-base text-gray-500 cursor-pointer"
                >
                  {ConfirmshowPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              {/* Remember me */}
              <div className="flex items-center justify-between mb-6">
                <label className="flex items-center gap-2 line-h-none text-sm text-gray-700 remove-r-star">
                  <Input
                    type="checkbox"
                    name="remember"
                    checked={values.remember}
                    onChange={handleChange}
                    className="mb-0"
                  />
                  <span className="cursor-pointer">Remember me</span>
                </label>
              </div>
              {/* Buttons */}
              {isSubmitting && <LoaderCard />}
              <div className="flex justify-end space-x-4 mb-4">
                <button
                  type="submit"
                  className="w-full bg-[#eee5de] cursor-pointer text-gray-800 py-2 rounded-md hover:bg-[#e2d9d1]"
                >
                  Signup
                </button>
              </div>

              {/* Back to login */}
              <div className="text-sm text-gray-800 text-center">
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
