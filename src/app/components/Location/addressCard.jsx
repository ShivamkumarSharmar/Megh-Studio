"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/app/context/authContext";
import { useRouter } from "next/navigation";

export default function AddressCard({ onEditClick }) {
  const { user } = useAuth();
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchAddresses = async () => {
      if (!user?.email) return;

      try {
        const res = await fetch(`/api/location/?email=${user?.email}`);
        const data = await res.json();
        console.log("Results Data:", data);
        if (res.ok && Array.isArray(data.data)) {
          setLocations(data.data);
        } else {
          console.error("Failed to get location data", data.message);
        }
      } catch (error) {
        console.error("Error fetching location:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAddresses();
  }, [user]);

  if (loading) {
    return <p className="p-6 text-sm text-gray-500">Loading addresses...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Your Saved Addresses</h1>

      {locations.length > 0 ? (
        <div className="space-y-4">
          {locations.map((loc, index) => (
            <div
              key={loc._id || index}
              className="bg-white rounded-lg p-4 shadow border"
            >
              <div className="text-sm text-gray-700 mb-1">
                <strong>Address {index + 1}</strong>{" "}
                {loc.default && (
                  <span className="text-green-600 font-medium ml-2">
                    [Default]
                  </span>
                )}
              </div>
              <div className="text-sm">
                <div>Country: {loc.countryName}</div>
                <div>State: {loc.stateName}</div>
                <div>City: {loc.cityName}</div>
                <div>Address 1: {loc.address1}</div>
                <div>Address 2: {loc.address2}</div>
                <div>Pincode: {loc.pincode}</div>
              </div>
              <button
                className="mt-2 text-blue-600 hover:underline text-sm"
                onClick={()=>onEditClick(loc)}   
              >
                Edit
              </button>
              <div data-id={loc._id}>Delete</div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-2xl text-gray-600">No addresses saved.</p>
      )}
    </div>
  );
}
