"use client";

import { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import Input from "../../components/UIComponent/Input/input";
import toast, { Toaster } from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CountrySelect,
  StateSelect,
  CitySelect,
} from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";
import { useAuth } from "@/app/context/authContext";
import LoaderCard from "@/app/components/Loader/loader"; 

export default function AddOrEditLocation({ editDataOne }) {
  const router = useRouter();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const editDataRaw = searchParams.get("edit");
  const editData = editDataRaw ? JSON.parse(decodeURIComponent(editDataRaw)) :editDataOne?editDataOne: null;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countryId, setCountryId] = useState(null);
  const [stateId, setStateId] = useState(null);
  const [cityId, setCityId] = useState(null);
  const [formKey, setFormKey] = useState(0);

  const isEditMode = Boolean(editData?._id);

  const initialValues = {
    email: user?.email || "",
    id: editData?._id || "",
    country: editData?.country || "",
    countryName: editData?.countryName || "",
    state: editData?.state || "",
    stateName: editData?.stateName || "",
    city: editData?.city || "",
    cityName: editData?.cityName || "",
    address1: editData?.address1 || "",
    address2: editData?.address2 || "",
    pincode: editData?.pincode || "",
    default: editData?.default || false,
  };

  useEffect(() => {
    if (editData) {
      setCountryId(editData.country);
      setStateId(editData.state);
      setCityId(editData.city);
    }
  }, [editData]); 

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

  const handleSubmit = async (values, { setFieldValue, resetForm }) => {
    setIsSubmitting(true);

    try {
      const endpoint = isEditMode ? "/api/location/edit" : "/api/location/add";
      const method = isEditMode ? "PUT" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (response.ok) {
        toast.success(data.message || `Location ${isEditMode ? "updated" : "added"} successfully`);
        resetForm();
        setCountryId(null);
        setStateId(null);
        setCityId(null);
        setFormKey(prev => prev + 1);
        router.push("/location");
      } else {
        toast.error(data.message || "Failed to submit location");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }

    setIsSubmitting(false);
  };

  return (
    <div className="flex items-center justify-center">
      <div className="w-full px-4">
        <Toaster position="top-right" />
        <Formik
          key={formKey}
          initialValues={initialValues}
          enableReinitialize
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
              <Input
                name="email"
                type="hidden"
                value={values.email}
                onChange={handleChange}
              />
              <Input
                name="id"
                type="hidden"
                value={values.id}
                onChange={handleChange}
              />

              <div className="grid grid-cols-1 gap-x-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">
                    Country <span className="text-red-500">*</span>
                  </label>
                  <CountrySelect
                    value={
                      countryId && values.countryName
                        ? { id: countryId, name: values.countryName }
                        : null
                    }   
                    onChange={(val) => {
                      setCountryId(val.id);
                      setFieldValue("country", val.id);
                      setFieldValue("countryName", val.name);
                      setStateId(null);
                      setCityId(null);
                      setFieldValue("state", "");
                      setFieldValue("stateName", "");
                      setFieldValue("city", "");
                      setFieldValue("cityName", "");
                    }}
                  />
                  {touched.country && errors.country && (
                    <p className="text-sm text-red-500">{errors.country}</p>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">
                    State <span className="text-red-500">*</span>
                  </label>
                  <StateSelect
                    countryid={countryId}
                    value={
                      stateId && values.stateName
                        ? { id: stateId, name: values.stateName }
                        : null
                    }
                    onChange={(val) => {
                      setStateId(val.id);
                      setFieldValue("state", val.id);
                      setFieldValue("stateName", val.name);
                      setCityId(null);
                      setFieldValue("city", "");
                      setFieldValue("cityName", "");
                    }}
                  />
                  {touched.state && errors.state && (
                    <p className="text-sm text-red-500">{errors.state}</p>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">
                    City <span className="text-red-500">*</span>
                  </label>
                  <CitySelect
                    countryid={countryId}
                    stateid={stateId}
                    value={
                      cityId && values.cityName
                        ? { id: cityId, name: values.cityName }
                        : null
                    }
                    onChange={(val) => {
                      setCityId(val.id);
                      setFieldValue("city", val.id);
                      setFieldValue("cityName", val.name);
                    }}
                  />
                  {touched.city && errors.city && (
                    <p className="text-sm text-red-500">{errors.city}</p>
                  )}
                </div>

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

              <label className="flex items-center gap-2 text-sm text-gray-700 mb-4 remove-r-star">
                <Input
                  type="checkbox"
                  name="default"
                  checked={values.default}
                  onChange={handleChange}
                  className="mb-0"
                />
                Set as default location
              </label>

              <div className="flex justify-end">
                {isSubmitting && <LoaderCard />}
                <button
                  type="submit"
                  className="w-auto px-10 bg-[#eee5de] pointer text-gray-800 py-2 rounded-md hover:bg-[#e2d9d1]"
                >
                  {isEditMode ? "Update Location" : "Add Location"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
