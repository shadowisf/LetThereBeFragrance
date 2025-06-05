import { useAuth } from "@/src/context/AuthContext";
import YourAddressBookFormClient from "./components/YourAddressBookFormClient";
import YourInformationFormClient from "./components/YourInformationFormClient";
import HelloUser from "./components/HelloUser";

export default function AccountPage() {
  return (
    <>
      <main className="space-y-48 py-48">
        <section className="px-6 md:px-16 lg:px-48 space-y-8">
          <HelloUser />
        </section>

        <section className="px-6 md:px-16 lg:px-48 space-y-8">
          <div className="flex items-center gap-4">
            <div className="flex-grow border-t border-black" />
            <h1 className="font-bold text-3xl text-center">Your Information</h1>
            <div className="flex-grow border-t border-black" />
          </div>

          <div className="px-6 md:px-16 lg:px-48 space-y-8 max-w-4xl mx-auto">
            <YourInformationFormClient />
          </div>
        </section>

        <section className="px-6 md:px-16 lg:px-48 space-y-8">
          <div className="flex items-center gap-4">
            <div className="flex-grow border-t border-black" />
            <h1 className="font-bold text-3xl text-center">
              Your Address Book
            </h1>
            <div className="flex-grow border-t border-black" />
          </div>

          <div className="px-6 md:px-16 lg:px-48 space-y-8 max-w-4xl mx-auto">
            <YourAddressBookFormClient />
          </div>
        </section>
      </main>

      {/* <main className="py-48 px-6 md:px-16 lg:px-48 space-y-8">
        <div className="flex items-center gap-4">
          <div className="flex-grow border-t border-black" />
          <h1 className="font-bold text-3xl text-center">Your Address Book</h1>
          <div className="flex-grow border-t border-black" />
        </div>

        <section className="px-6 md:px-16 lg:px-48 space-y-8 max-w-4xl mx-auto">
          <div className="space-y-4">
            <div>
              <label>Full Name:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />
            </div>
            <div>
              <label>Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />
            </div>
            <div>
              <label>Phone:</label>
              <PhoneInput
                defaultCountry="AE"
                placeholder="Phone Number"
                defaultValue={phone}
                onChange={setPhone}
                className="w-full border px-3 py-2 rounded"
              />
            </div>
          </div>
        </section>
      </main> */}

      {/* <div className="py-30 px-6 md:px-16 lg:px-48 space-y-16"> */}
      {/* Greeting */}
      {/* <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">Hello, {name}</h1>
          <p className="text-lg text-gray-600">
            Welcome back to your account dashboard
          </p>
        </div> */}

      {/* Account Info */}
      {/* <section className="max-w-2xl mx-auto w-full space-y-6">
          <h2 className="text-2xl font-semibold text-center">
            Your Information
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block mb-1">Name:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            <div>
              <label className="block mb-1">Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            <div>
              <label className="block mb-1">Phone:</label>
              <PhoneInput
                defaultCountry="AE"
                placeholder="Phone Number"
                defaultValue={phone}
                onChange={setPhone}
                className="w-full border px-3 py-2 rounded"
              />
            </div>
          </div> */}

      {/* Address Section */}
      {/* <div className="space-y-4">
            <h3 className="text-xl font-medium mt-6">Address Book</h3>
            <div>
              <label>Country:</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />
            </div>
            <div>
              <label>Address:</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />
            </div>
          </div> */}

      {/*  <div className="flex justify-center gap-4 mt-4">
            <FilledButton size="lg" onClick={handleUpdate}>
              Update Account
            </FilledButton>
            <FilledButton size="lg" onClick={signOut}>
              Sign Out
            </FilledButton>
          </div>
        </section> */}

      {/* Order History */}
      {/* <section className="max-w-4xl mx-auto w-full">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Order History
        </h2>
        <div className="overflow-x-auto">
          <table className="table-auto border w-full text-left">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 border">Order</th>
                <th className="px-4 py-2 border">Placed On</th>
                <th className="px-4 py-2 border">Total</th>
                <th className="px-4 py-2 border">Quantity</th>
                <th className="px-4 py-2 border">Size</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-4 py-2 border"></td>
                <td className="px-4 py-2 border"></td>
                <td className="px-4 py-2 border">$</td>
                <td className="px-4 py-2 border"></td>
                <td className="px-4 py-2 border"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section> */}
      {/* </div> */}
    </>
  );
}
