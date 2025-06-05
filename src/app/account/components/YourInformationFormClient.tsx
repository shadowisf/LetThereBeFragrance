"use client";

import FilledButton from "@/src/components/ui/FilledButton";
import { useAuth } from "@/src/context/AuthContext";
import { E164Number } from "libphonenumber-js";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

export default function YourInformationFormClient() {
  const { session, signOut } = useAuth();

  async function handleUpdateAccount() {
    console.log("update account");
  }

  return (
    <div className="space-y-4">
      <div>
        <label>Full Name:</label>
        <input
          type="text"
          defaultValue={session?.user?.user_metadata.display_name}
          placeholder="Full Name"
          className="w-full border px-3 py-2 outline-none"
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          defaultValue={session?.user.email}
          placeholder="Email"
          className="w-full border px-3 py-2 outline-none"
        />
      </div>
      <div>
        <label>Phone:</label>
        <PhoneInput
          name="phone"
          defaultCountry="AE"
          placeholder="Phone Number"
          value={
            session?.user.user_metadata.phone.replace(/\s+/g, "") as E164Number
          }
          onChange={() => {}}
          className="w-full border px-3 py-2 outline-none"
        />
      </div>
      <div className="text-center">
        <FilledButton size="lg" onClick={handleUpdateAccount}>
          Update Account
        </FilledButton>
      </div>
    </div>
  );
}
