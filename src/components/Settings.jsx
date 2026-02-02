export default function Settings() {
  return (
    <div className=" min-h-screen  flex justify-center items-start py-20 px-4">

      <div className="w-full max-w-3xl shadow-2xl rounded-2xl p-8">
        
        {/* Title */}
        <h2 className="text-3xl font-extrabold text-indigo-400 mb-2">
          Settings
        </h2>
        <p className="text-gray-400 mb-10">
          Manage your account preferences and application settings.
        </p>

        {/* Profile */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-4">Profile</h3>

          <div className="grid sm:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Username"
              className="border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500"
            />

            <input
              type="email"
              placeholder="Email"
              className="border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Preferences */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-4">Preferences</h3>

          <div className="flex justify-between items-center p-4 rounded-xl mb-4">
            <span className="">Dark Mode</span>
            <input type="checkbox" className="accent-indigo-500 w-5 h-5" />
          </div>

          <div className="flex justify-between items-center  p-4 rounded-xl">
            <span className="">Email Notifications</span>
            <input type="checkbox" className="accent-indigo-500 w-5 h-5" />
          </div>
        </div>

        {/* Security */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-4">Security</h3>

          <div className="grid sm:grid-cols-2 gap-6">
            <input
              type="password"
              placeholder="New Password"
              className=" border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              className=" border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Save Button */}
        <button className="w-full bg-indigo-500 hover:bg-indigo-600 py-3 rounded-xl font-semibold transition">
          Save Changes
        </button>

      </div>

    </div>
  );
}
