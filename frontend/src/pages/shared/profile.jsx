import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
} from "react-icons/hi";
import Navbar from "../../components/navigation/navbar";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import { useAuthContext } from "../../context/authContext";
import { useState } from "react";

const Profile = () => {
  const { user, setUser, token } = useAuthContext();

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [removeProfilePic, setRemoveProfilePic] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      // 11 digits
      const numericValue = value.replace(/\D/g, "").slice(0, 11);
      setFormData({ ...formData, [name]: numericValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleImgChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setRemoveProfilePic(false);
    }
  };

  // Update profile function
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("phone", formData.phone);
      data.append("address", formData.address);

      if (imageFile) data.append("profilePic", imageFile);
      if (removeProfilePic) data.append("removeProfilePic", true);

      const res = await axios.put(`${BACKEND_API_URL}/user/profile`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.success) {
        const updateUser = res.data.user;
        setUser(updateUser);
        localStorage.setItem("user", JSON.stringify(updateUser));
        setIsEditing(false);
        setImageFile(null);
        setImagePreview(null);
        setRemoveProfilePic(false);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" bg-gray-50">
      {user?.role !== "seller" && <Navbar />}

      <div className="max-w-4xl mx-auto px-4 py-24">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900">Personal Profile</h1>

          <p className="mt-2 text-gray-500">
            Manage your personal information and account settings.
          </p>
        </div>

        {/* Profile Card */}
        <div className="mx-auto w-full max-w-[730px] bg-white border border-gray-200 rounded-3xl shadow-sm p-6">
          {/* Top */}
          <div className="flex items-center gap-6">
            <div className="w-28 h-28 rounded-[26px] bg-teal-100 border-4 border-white shadow-lg flex items-center justify-center">
              <span className="text-5xl font-bold text-teal-500">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>

            <div>
              <h2 className="text-3xl font-bold">{user?.name}</h2>

              <span className="inline-flex mt-2 bg-teal-100 text-teal-600 text-xs font-semibold uppercase px-4 py-1.5 rounded-full">
                {user?.role}
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="mt-12 space-y-8">
            {/* Email */}
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center">
                <HiOutlineMail className="text-2xl text-teal-600" />
              </div>

              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <h3 className="text-xl font-semibold">{user?.email}</h3>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center">
                <HiOutlinePhone className="text-2xl text-teal-600" />
              </div>

              <div>
                <p className="text-sm text-gray-500">Phone Number</p>
                <h3 className="text-xl font-semibold">
                  {user?.phone || "Not provided"}
                </h3>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center">
                <HiOutlineLocationMarker className="text-2xl text-teal-600" />
              </div>

              <div>
                <p className="text-sm text-gray-500">Location / Address</p>
                <h3 className="text-xl font-semibold">
                  {user?.address || "Not provided"}
                </h3>
              </div>
            </div>
          </div>

          <hr className="my-10" />

          <button
            onClick={() => {
              setIsEditing(true);
              setFormData({
                name: user?.name || "",
                phone: user?.phone || "",
                address: user?.address || "",
              });
            }}
            className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-10 py-3 rounded-xl transition"
          >
            Edit Profile Details
          </button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Edit Profile
            </h2>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleUpdate} className="space-y-5">
              {/* Profile Picture */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-24 h-24 rounded-2xl bg-teal-100 border-4 border-white shadow-lg flex items-center justify-center overflow-hidden">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : removeProfilePic ? (
                    <span className="text-4xl font-bold text-teal-500">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  ) : user?.profilePic ? (
                    <img
                      src={user.profilePic}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-4xl font-bold text-teal-500">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <label className="cursor-pointer text-sm text-teal-600 hover:underline font-medium">
                    Change Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImgChange}
                      className="hidden"
                    />
                  </label>

                  {(imageFile || (user?.profilePic && !removeProfilePic)) && (
                    <button
                      type="button"
                      onClick={() => {
                        setImageFile(null);
                        setImagePreview(null);
                        if (user?.profilePic) setRemoveProfilePic(true);
                      }}
                      className="text-sm text-red-500 hover:underline font-medium"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="03001234567"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="City, Country"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-semibold py-2.5 rounded-xl transition"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setError(null);
                    setImageFile(null);
                    setImagePreview(null);
                    setRemoveProfilePic(false);
                  }}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
