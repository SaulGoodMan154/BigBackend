import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";

// Sample Data for demonstration since backend is not yet connected
const samplePurchases = [
  {
    id: 1,
    game: "PUBG Mobile",
    date: "2024-06-12",
    price: "₹1500",
    accountInfo: "Level 42, Legendary Skin",
  },
  {
    id: 2,
    game: "Fortnite",
    date: "2024-07-01",
    price: "₹1200",
    accountInfo: "Season OG, Rare Skins",
  },
];

const sampleListings = [
  {
    id: 1,
    game: "Free Fire",
    listed: "2024-08-01",
    price: "₹1000",
    status: "Active",
  },
  {
    id: 2,
    game: "Apex Legends",
    listed: "2024-07-15",
    price: "₹900",
    status: "Sold",
  },
];

const sampleOrderHistory = [
  {
    id: 1,
    type: "Purchase",
    item: "COD Mobile Account",
    amount: "₹1250",
    date: "2024-07-12",
  },
  {
    id: 2,
    type: "Sold",
    item: "Free Fire Account",
    amount: "₹1000",
    date: "2024-07-18",
  },
];

const Profile = () => {
  const [user, setUser] = useState(undefined);
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(null);
  const [editing, setEditing] = useState(false);
  const [profileData, setProfileData] = useState({ email: "", name: "" });
  const [pwData, setPwData] = useState({ password: "", confirm: "" });
  const [pwMsg, setPwMsg] = useState("");
  const [editMsg, setEditMsg] = useState("");

  useEffect(() => {
    let isMounted = true;
    supabase.auth
      .getUser()
      .then(({ data: { user } }) => {
        if (isMounted) {
          setUser(user);
          setProfileData({
            email: user?.email || "",
            name: user?.user_metadata?.full_name || "",
          });
        }
      })
      .catch(() => {
        if (isMounted) setUser(null);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (isMounted) {
        setUser(session?.user || null);
        setProfileData({
          email: session?.user?.email || "",
          name: session?.user?.user_metadata?.full_name || "",
        });
      }
    });

    return () => {
      isMounted = false;
      if (subscription && typeof subscription.unsubscribe === "function")
        subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (avatar) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(avatar);
    } else {
      setPreview(null);
    }
  }, [avatar]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    // Optionally redirect after logout
    // window.location.href = "/login";
  };

  const handleProfileEdit = async (e) => {
    e.preventDefault();
    setEditMsg("");

    if (!profileData.email || !profileData.name) {
      setEditMsg("Name and email cannot be empty.");
      return;
    }
    const { error } = await supabase.auth.updateUser({
      email: profileData.email,
      data: { full_name: profileData.name },
    });
    if (error) {
      setEditMsg("Failed to update: " + error.message);
    } else {
      setEditMsg("Profile updated! (Email change may require re-verification)");
      setEditing(false);
    }
  };

  const handlePwChange = async (e) => {
    e.preventDefault();
    setPwMsg("");

    if (pwData.password !== pwData.confirm) {
      setPwMsg("Passwords do not match.");
      return;
    }
    if (!pwData.password) {
      setPwMsg("Password cannot be empty.");
      return;
    }

    const { error } = await supabase.auth.updateUser({
      password: pwData.password,
    });
    if (error) {
      setPwMsg("Failed to change password: " + error.message);
    } else {
      setPwMsg("Password changed successfully!");
      setPwData({ password: "", confirm: "" });
    }
  };

  if (user === undefined) {
    return (
      <div
        className="min-h-screen bg-gray-900 pt-24 pb-12 flex items-center justify-center"
        style={{ fontFamily: "Space Grotesk" }}
      >
        <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full text-center">
          <p className="text-gray-400 text-xl">Loading user info...</p>
        </div>
      </div>
    );
  }
  if (user === null) {
    return (
      <div
        className="min-h-screen bg-gray-900 pt-24 pb-12 flex items-center justify-center"
        style={{ fontFamily: "Space Grotesk" }}
      >
        <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-white mb-6">Not Logged In</h1>
          <p className="text-gray-400">Please log in to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gray-900 pt-24 pb-12"
      style={{ fontFamily: "Space Grotesk" }}
    >
      <div className="container mx-auto px-2 md:px-6">
        <div className="bg-gray-800 rounded-2xl p-8 max-w-3xl mx-auto shadow-xl">
          {/* User Main Info and Avatar */}
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 border-b border-gray-700 pb-10">
            <div className="mb-4 md:mb-0 flex flex-col items-center w-full md:w-auto">
              <div className="w-32 h-32 rounded-full bg-gray-700 overflow-hidden flex items-center justify-center">
                {preview ? (
                  <img
                    src={preview}
                    alt="Profile avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-5xl text-gray-400">🧑</span>
                )}
              </div>
              <label className="mt-3 text-xs text-white cursor-pointer bg-purple-600 px-3 py-2 rounded hover:bg-purple-700 transition w-full text-center">
                Upload Avatar
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    setAvatar(e.target.files && e.target.files[0])
                  }
                />
              </label>
            </div>
            {!editing ? (
              <div className="flex-1 ml-0 md:ml-12 w-full">
                <h1 className="text-4xl font-bold text-white mb-4">
                  My Profile
                </h1>
                <div className="text-white space-y-2 text-lg">
                  <div>
                    <strong>Name:</strong> {profileData.name || "—"}
                  </div>
                  <div>
                    <strong>Email:</strong> {user.email}
                  </div>
                  <button
                    className="mt-5 w-full md:w-auto bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded text-lg"
                    onClick={() => setEditing(true)}
                  >
                    Edit Profile
                  </button>
                </div>
              </div>
            ) : (
              <form
                className="flex-1 ml-0 md:ml-12 w-full"
                onSubmit={handleProfileEdit}
              >
                <h2 className="text-2xl text-white font-semibold mb-3">
                  Edit Profile
                </h2>
                <input
                  type="text"
                  className="w-full bg-gray-700 text-white p-3 rounded mb-3"
                  value={profileData.name}
                  onChange={(e) =>
                    setProfileData({ ...profileData, name: e.target.value })
                  }
                  placeholder="Full Name"
                />
                <input
                  type="email"
                  className="w-full bg-gray-700 text-white p-3 rounded mb-3"
                  value={profileData.email}
                  onChange={(e) =>
                    setProfileData({ ...profileData, email: e.target.value })
                  }
                  placeholder="Email"
                />
                <div className="flex flex-col md:flex-row gap-3">
                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded text-lg w-full md:w-auto"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="text-gray-300 px-8 py-3 rounded bg-gray-700 w-full md:w-auto"
                  >
                    Cancel
                  </button>
                </div>
                {editMsg && (
                  <p className="text-md text-yellow-400 mt-3">{editMsg}</p>
                )}
              </form>
            )}
            <button
              onClick={handleLogout}
              className="md:ml-12 mt-8 md:mt-0 w-full md:w-auto bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded text-lg"
            >
              Logout
            </button>
          </div>

          {/* Purchased Accounts */}
          <section className="mb-10">
            <h2 className="text-2xl text-white font-semibold mb-4">
              Purchased Accounts
            </h2>
            {samplePurchases.length > 0 ? (
              <ul className="space-y-3">
                {samplePurchases.map((acc) => (
                  <li
                    key={acc.id}
                    className="bg-gray-700 rounded p-4 flex flex-wrap justify-between items-center"
                  >
                    <div>
                      <span className="font-bold">{acc.game}</span> &mdash;{" "}
                      {acc.accountInfo}
                      <div className="text-gray-400 text-sm mt-1">
                        Purchased: {acc.date}
                      </div>
                    </div>
                    <span className="bg-green-600 text-white px-5 py-2 rounded text-lg mt-2 md:mt-0">
                      {acc.price}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400">No purchases yet.</p>
            )}
          </section>

          {/* Your Listings */}
          <section className="mb-10">
            <h2 className="text-2xl text-white font-semibold mb-4">
              Your Listings for Sale
            </h2>
            {sampleListings.length > 0 ? (
              <ul className="space-y-3">
                {sampleListings.map((acc) => (
                  <li
                    key={acc.id}
                    className="bg-gray-700 rounded p-4 flex flex-wrap justify-between items-center"
                  >
                    <div>
                      <span className="font-bold">{acc.game}</span>
                      <div className="text-gray-400 text-sm mt-1">
                        Listed: {acc.listed}
                      </div>
                    </div>
                    <div className="flex flex-col md:flex-row gap-3 items-center mt-2 md:mt-0">
                      <span
                        className={`px-4 py-2 rounded text-lg ${
                          acc.status === "Sold"
                            ? "bg-gray-400"
                            : "bg-purple-600 text-white"
                        }`}
                      >
                        {acc.status}
                      </span>
                      <span className="bg-green-600 text-white px-5 py-2 rounded text-lg">
                        {acc.price}
                      </span>
                      <div className="flex flex-col space-y-2">
                        <button className="text-yellow-300 text-sm font-semibold">
                          Edit
                        </button>
                        <button className="text-red-400 text-sm font-semibold">
                          Delete
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400">No active listings.</p>
            )}
          </section>

          {/* Order/Transaction History */}
          <section className="mb-10">
            <h2 className="text-2xl text-white font-semibold mb-4">
              Order/Transaction History
            </h2>
            {sampleOrderHistory.length > 0 ? (
              <ul className="space-y-2">
                {sampleOrderHistory.map((order) => (
                  <li
                    key={order.id}
                    className="bg-gray-700 rounded p-4 flex justify-between items-center"
                  >
                    <span>
                      {order.type}: <strong>{order.item}</strong> on{" "}
                      {order.date}
                    </span>
                    <span className="text-green-400 text-lg font-bold">
                      {order.amount}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400">No transaction history.</p>
            )}
          </section>

          {/* Change Password */}
          <section className="mb-10">
            <h2 className="text-2xl text-white font-semibold mb-4">
              Change Password
            </h2>
            <form className="space-y-4 max-w-lg" onSubmit={handlePwChange}>
              <input
                type="password"
                className="w-full bg-gray-700 text-white p-4 rounded"
                value={pwData.password}
                onChange={(e) =>
                  setPwData({ ...pwData, password: e.target.value })
                }
                placeholder="New Password"
              />
              <input
                type="password"
                className="w-full bg-gray-700 text-white p-4 rounded"
                value={pwData.confirm}
                onChange={(e) =>
                  setPwData({ ...pwData, confirm: e.target.value })
                }
                placeholder="Confirm New Password"
              />
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white w-full px-8 py-3 rounded text-lg"
              >
                Update Password
              </button>
              {pwMsg && <p className="text-yellow-400 mt-2">{pwMsg}</p>}
            </form>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Profile;
