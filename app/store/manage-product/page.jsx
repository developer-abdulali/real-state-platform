"use client";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import Image from "next/image";
import Loading from "@/components/Loading";
import { useAuth, useUser } from "@clerk/nextjs";
import axios from "axios";
import { SquarePen, Trash2 } from "lucide-react";
import { categories } from "../add-product/page";
import EditProductModal from "@/components/EditProductModal";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";

const categoryOptions = categories?.map((cat) => ({
  value: cat,
  label: cat,
}));

export default function StoreManageProducts() {
  const { user } = useUser();
  const { getToken } = useAuth();
  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$";
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editProductData, setEditProductData] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  const fetchProducts = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get("/api/store/product", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(
        data?.products.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )
      );
    } catch (error) {
      toast.error(error?.response?.data?.error || error?.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleStock = async (productId) => {
    try {
      const token = await getToken();
      await toast.promise(
        axios.post(
          "/api/stock-toggle",
          { productId },
          { headers: { Authorization: `Bearer ${token}` } }
        ),
        {
          loading: "Updating stock...",
          success: (res) => {
            setProducts((prevProducts) =>
              prevProducts.map((product) =>
                product.id === productId
                  ? { ...product, inStock: !product.inStock }
                  : product
              )
            );
            return res.data?.message || "Stock updated successfully!";
          },
          error: (err) => err?.response?.data?.error || err?.message,
        }
      );
    } catch (error) {
      toast.error(error?.response?.data?.error || error?.message);
    }
  };

  const deleteProduct = async (productId) => {
    try {
      const token = await getToken();
      await toast.promise(
        axios.delete(`/api/store/product?id=${productId}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        {
          loading: "Deleting product...",
          success: (res) => {
            setProducts((prev) => prev.filter((p) => p.id !== productId));
            return res.data?.message || "Product deleted successfully!";
          },
          error: (err) => err?.response?.data?.error || err?.message,
        }
      );
    } catch (error) {
      toast.error(error?.response?.data?.error || error?.message);
    }
  };

  const openEditModal = (product) => {
    setEditProductData(product);
    setIsModalOpen(true);
  };

  const closeEditModal = () => {
    setIsModalOpen(false);
    setEditProductData(null);
  };

  const saveEditProduct = async () => {
    try {
      const token = await getToken();
      await toast.promise(
        axios.patch("/api/store/product", editProductData, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        {
          loading: "Saving changes...",
          success: (res) => {
            setProducts((prev) =>
              prev.map((p) =>
                p.id === editProductData.id ? { ...p, ...editProductData } : p
              )
            );
            closeEditModal();
            return res.data?.message || "Product updated successfully!";
          },
          error: (err) => err?.response?.data?.error || err?.message,
        }
      );
    } catch (error) {
      toast.error(error?.response?.data?.error || error?.message);
    }
  };

  const openDeleteModal = (product) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setProductToDelete(null);
  };

  const confirmDelete = () => {
    toast.promise(deleteProduct(productToDelete.id), {
      loading: "Deleting...",
    });
    closeDeleteModal();
  };

  useEffect(() => {
    user && fetchProducts();
  }, [user]);

  if (loading) return <Loading />;

  return (
    <>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Manage <span className="text-blue-600">Products</span>
        </h1>
        <div className="overflow-x-auto bg-white rounded-lg shadow-sm ring-1 ring-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                  MRP
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products?.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <Image
                        width={40}
                        height={40}
                        className="rounded-md shadow-sm"
                        src={product.images[0]}
                        alt={product.name}
                      />
                      <span className="font-medium text-gray-900">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-normal max-w-xs hidden md:table-cell">
                    <p className="text-gray-600 truncate">
                      {product.description}
                    </p>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="text-gray-700">
                      {currency} {product.mrp.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-900 font-medium">
                      {currency} {product.price.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          onChange={() => toggleStock(product.id)}
                          checked={product.inStock}
                        />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-600 transition-colors"></div>
                        <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-6"></div>
                      </label>
                      <button
                        onClick={() => openDeleteModal(product)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => openEditModal(product)}
                        className="text-blue-500 hover:text-blue-700 transition-colors"
                      >
                        <SquarePen className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {isModalOpen && (
        <EditProductModal
          closeEditModal={closeEditModal}
          setEditProductData={setEditProductData}
          editProductData={editProductData}
          categoryOptions={categoryOptions}
          saveEditProduct={saveEditProduct}
        />
      )}
      {isDeleteModalOpen && (
        <DeleteConfirmationModal
          closeDeleteModal={closeDeleteModal}
          confirmDelete={confirmDelete}
          productName={productToDelete?.name}
        />
      )}
    </>
  );
}
