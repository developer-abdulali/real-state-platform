// import React from "react";
// import Select from "react-select";
// import { X } from "lucide-react";
// import toast from "react-hot-toast";

// export default function EditProductModal({
//   closeEditModal,
//   setEditProductData,
//   editProductData,
//   categoryOptions,
//   saveEditProduct,
// }) {
//   return (
//     <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
//       <div className="bg-white rounded-xl w-full max-w-lg p-6 relative shadow-lg">
//         {/* Close Button */}
//         <button
//           onClick={closeEditModal}
//           className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
//         >
//           <X className="w-5 h-5" />
//         </button>

//         <h2 className="text-xl font-semibold mb-6 text-gray-800">
//           Edit Product
//         </h2>

//         <div className="space-y-4">
//           <label>Product Name</label>
//           <input
//             type="text"
//             placeholder="Name"
//             className="w-full border rounded-lg p-3 focus:ring focus:ring-blue-200"
//             value={editProductData?.name || ""}
//             onChange={(e) =>
//               setEditProductData({
//                 ...editProductData,
//                 name: e.target.value,
//               })
//             }
//           />
//           <label>Product Description</label>
//           <textarea
//             placeholder="Description"
//             className="w-full border rounded-lg p-3 focus:ring focus:ring-blue-200"
//             rows="3"
//             value={editProductData?.description || ""}
//             onChange={(e) =>
//               setEditProductData({
//                 ...editProductData,
//                 description: e.target.value,
//               })
//             }
//           />
//           <label>Product MRP</label>
//           <div className="flex gap-4">
//             <input
//               type="number"
//               placeholder="MRP"
//               className="w-1/2 border rounded-lg p-3 focus:ring focus:ring-blue-200"
//               value={editProductData?.mrp || ""}
//               onChange={(e) =>
//                 setEditProductData({
//                   ...editProductData,
//                   mrp: Number(e.target.value),
//                 })
//               }
//             />
//             <label>Product Price</label>
//             <input
//               type="number"
//               placeholder="Price"
//               className="w-1/2 border rounded-lg p-3 focus:ring focus:ring-blue-200"
//               value={editProductData?.price || ""}
//               onChange={(e) =>
//                 setEditProductData({
//                   ...editProductData,
//                   price: Number(e.target.value),
//                 })
//               }
//             />
//           </div>
//           <label>Product Categories</label>
//           {/* Category Dropdown */}
//           <Select
//             className="react-select-container"
//             classNamePrefix="react-select"
//             options={categoryOptions}
//             value={
//               editProductData?.category
//                 ? {
//                     value: editProductData.category,
//                     label: editProductData.category,
//                   }
//                 : null
//             }
//             onChange={(selected) =>
//               setEditProductData({
//                 ...editProductData,
//                 category: selected?.value || "",
//               })
//             }
//             placeholder="Select Category"
//           />
//         </div>

//         <div className="flex justify-end gap-3 mt-6">
//           <button
//             onClick={closeEditModal}
//             className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={() =>
//               toast.promise(saveEditProduct(), { loading: "Updating..." })
//             }
//             className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700"
//           >
//             Save
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import React from "react";
import Select from "react-select";
import { X } from "lucide-react";

export default function EditProductModal({
  closeEditModal,
  setEditProductData,
  editProductData,
  categoryOptions,
  saveEditProduct,
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-xl w-full max-w-lg p-6 shadow-lg">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Edit Product</h2>
          <button
            onClick={closeEditModal}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name
            </label>
            <input
              type="text"
              placeholder="Name"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={editProductData?.name || ""}
              onChange={(e) =>
                setEditProductData({
                  ...editProductData,
                  name: e.target.value,
                })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Description
            </label>
            <textarea
              placeholder="Description"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="3"
              value={editProductData?.description || ""}
              onChange={(e) =>
                setEditProductData({
                  ...editProductData,
                  description: e.target.value,
                })
              }
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product MRP
              </label>
              <input
                type="number"
                placeholder="MRP"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={editProductData?.mrp || ""}
                onChange={(e) =>
                  setEditProductData({
                    ...editProductData,
                    mrp: Number(e.target.value),
                  })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Price
              </label>
              <input
                type="number"
                placeholder="Price"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={editProductData?.price || ""}
                onChange={(e) =>
                  setEditProductData({
                    ...editProductData,
                    price: Number(e.target.value),
                  })
                }
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Category
            </label>
            <Select
              className="react-select-container"
              classNamePrefix="react-select"
              options={categoryOptions}
              value={
                editProductData?.category
                  ? {
                      value: editProductData.category,
                      label: editProductData.category,
                    }
                  : null
              }
              onChange={(selected) =>
                setEditProductData({
                  ...editProductData,
                  category: selected?.value || "",
                })
              }
              placeholder="Select Category"
              styles={{
                control: (base) => ({
                  ...base,
                  borderColor: "#d1d5db",
                  "&:hover": { borderColor: "#9ca3af" },
                }),
              }}
            />
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={closeEditModal}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={saveEditProduct}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
