"use client";

import { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import Input from "../../components/UIComponent/Input/input";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
  CountrySelect,
  StateSelect,
  CitySelect,
} from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";
import { useAuth } from "@/app/context/authContext";
import LoaderCard from "@/app/components/Loader/loader";

export default function EditLocation({ locationData }) {
  const router = useRouter();
  const { user } = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countryId, setCountryId] = useState(locationData?.country || null);
  const [stateId, setStateId] = useState(locationData?.state || null);
  const [cityId, setCityId] = useState(locationData?.city || null);

  const initialValues = {
    id: locationData?.id || "",
    country: locationData?.country || "",
    state: locationData?.state || "",
    city: locationData?.city || "",
    address1: locationData?.address1 || "",
    address2: locationData?.address2 || "",
    pincode: locationData?.pincode || "",
    default: locationData?.default || false,
  };

  const validationSchema = Yup.object({
    country: Yup.string().required("Country is required"),
    state: Yup.string().required("State is required"),
    city: Yup.string().required("City is required"),
    address1: Yup.string().required("Address Line 1 is required"),
    address2: Yup.string(),
    pincode: Yup.string()
      .matches(/^[0-9]{6}$/, "Pincode must be 6 digits")
      .required("Pincode is required"),
    default: Yup.boolean(),
  });

  const handleSubmit = async (values) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/location/edit", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (response.ok) {
        toast.success(data.message || "Location updated successfully");
        router.push("/profile"); // Redirect if needed
      } else {
        toast.error(data.message || "Failed to update location");
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="flex items-center justify-center"> 
      <div className="w-full px-4"> 
        {/* <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Edit Location
        </h2> */}
        <Toaster position="top-right" />
        <Formik
          initialValues={initialValues}
          enableReinitialize={true}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            setFieldValue,
          }) => (
            <Form>
              {/* Hidden ID & Email */}
              <input type="hidden" name="id" value={values.id} />
              <input type="hidden" name="email" value={values.email} />

              <div className="grid grid-cols-1 gap-x-4">
                {/* Country */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country <span className="text-red-500">*</span>
                  </label>
                  <CountrySelect
                    value={countryId}
                    onChange={(val) => {
                      setCountryId(val.id);
                      setFieldValue("country", val.id);
                      setStateId(null);
                      setCityId(null);
                      setFieldValue("state", "");
                      setFieldValue("city", "");
                    }}
                  />
                  {touched.country && errors.country && (
                    <p className="text-sm text-red-500">{errors.country}</p>
                  )}
                </div>

                {/* State */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State <span className="text-red-500">*</span>
                  </label>
                  <StateSelect
                    countryid={countryId}
                    value={stateId}
                    onChange={(val) => {
                      setStateId(val.id);
                      setFieldValue("state", val.id);
                      setCityId(null);
                      setFieldValue("city", "");
                    }}
                  />
                  {touched.state && errors.state && (
                    <p className="text-sm text-red-500">{errors.state}</p>
                  )}
                </div>

                {/* City */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City <span className="text-red-500">*</span>
                  </label>
                  <CitySelect
                    countryid={countryId}
                    stateid={stateId}
                    value={cityId}
                    onChange={(val) => {
                      setCityId(val.id);
                      setFieldValue("city", val.id);
                    }}
                  />
                  {touched.city && errors.city && (
                    <p className="text-sm text-red-500">{errors.city}</p>
                  )}
                </div>

                <div>
                  <Input
                    label="Address Line 1"
                    name="address1"
                    type="text"
                    placeholder="Enter address line 1"
                    value={values.address1}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.address1}
                    touched={touched.address1}
                  />
                </div>

                <div>
                  <Input
                    label="Address Line 2"
                    name="address2"
                    type="text"
                    placeholder="Enter address line 2"
                    value={values.address2}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.address2}
                    touched={touched.address2}
                  />
                </div>

                <div>
                  <Input
                    label="Pincode"
                    name="pincode"
                    type="text"
                    placeholder="Enter pincode"
                    value={values.pincode}
                    onChange={(e) => {
                      const onlyNums = e.target.value.replace(/\D/g, "");
                      setFieldValue("pincode", onlyNums.slice(0, 6));
                    }}
                    onBlur={handleBlur}
                    error={errors.pincode}
                    touched={touched.pincode}
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-700 mb-4">
                <Input
                  type="checkbox"
                  name="default"
                  checked={values.default}
                  onChange={handleChange}
                />
                Set as default location
              </label>

              <div className="flex justify-end">
                {isSubmitting && <LoaderCard />}
                <button
                  type="submit"
                  className="w-auto px-10 bg-[#eee5de] text-gray-800 py-2 rounded-md hover:bg-[#e2d9d1]"
                >
                  Update Location
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
