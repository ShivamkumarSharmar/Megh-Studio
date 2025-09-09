"use client";
import { useState } from "react";
import RightSideModal from "./rightModal";
import AddLocation from "./addLocations"; // your form component
import AddressCard from "@/app/components/Location/addressCard";

export default function LocationsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const handleEditClick = (location) => {
    setEditData(location); // set edit data
    setModalOpen(true); // open modal
  };
  console.log("Edit Data show", editData);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Shipping & Billing Address</h1>

      <button
        onClick={() => setModalOpen(true)}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Add New Address
      </button>

      <AddressCard onEditClick={handleEditClick} />  

      <RightSideModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Address"
      >
        <AddLocation onClose={() => setModalOpen(false)}
        editDataOne={editData} />  
      </RightSideModal>
    </div>
  );
}
