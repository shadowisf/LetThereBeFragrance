"use client";

import FilledButton from "@/src/components/ui/FilledButton";
import { useAuth } from "@/src/context/AuthContext";

export default function YourAddressBookFormClient() {
  const { addressData } = useAuth();

  async function handleUpdateAddress() {
    console.log("update address");
  }

  return (
    <div className="space-y-4">
      <div>
        <label>Country:</label>
        <input
          type="text"
          name="country"
          placeholder="country"
          defaultValue={addressData?.country || ""}
          className="w-full border px-3 py-2 outline-none"
        />
      </div>
      <div>
        <label>Region:</label>
        <input
          type="text"
          name="region"
          placeholder="region"
          defaultValue={addressData?.region || ""}
          className="w-full border px-3 py-2 outline-none"
        />
      </div>
      <div>
        <label>Address:</label>
        <input
          type="text"
          name="address"
          placeholder="Address"
          defaultValue={addressData?.address || ""}
          className="w-full border px-3 py-2 outline-none"
        />
      </div>
      <div className="text-center">
        <FilledButton size="lg" onClick={handleUpdateAddress}>
          Update Address
        </FilledButton>
      </div>
    </div>
  );
}
