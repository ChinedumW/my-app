"use client";

// This directive makes this a client component, allowing the use of React hooks and browser APIs
// since this page requires interactive features like editing and deleting products

import Sidebar from "@/components/sidebar"; // Import the sidebar component for navigation
import { Search, Section, Menu } from "lucide-react"; // Import icons from Lucide React (though not used in this file)
import { useState, useEffect } from "react"; // Import useState hook for managing component state
import { getProducts, updateProduct, deleteProduct, Product } from "@/lib/inventory-utils";

// Main component for the Inventory page
export default function InventoryPage({}) {
  // State to hold the list of products, initialized with dummy data
  const [products, setProducts] = useState<Product[]>([]);
  // State to track which product is currently being edited (by SKU), null if none
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  // State to hold the form data during editing
  const [editForm, setEditForm] = useState({ name: "", price: 0, quantity: 0 });
  // State for search term
  const [searchTerm, setSearchTerm] = useState("");
  // State for sidebar open/close
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load products on component mount
  useEffect(() => {
    setProducts(getProducts());
  }, []);

  // Filtered products based on search term
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Function to start editing a product: sets the editing state and populates the form
  const handleEdit = (product: Product) => {
    setEditingProduct(product.sku);
    setEditForm({
      name: product.name,
      price: product.price,
      quantity: product.quantity,
    });
  };

  // Function to save changes: updates the product in the list and exits edit mode
  const handleSave = () => {
    if (editingProduct) {
      updateProduct(editingProduct, {
        name: editForm.name,
        price: editForm.price,
        quantity: editForm.quantity,
      });
      setProducts(getProducts()); // Refresh the products list
    }
    setEditingProduct(null);
  };

  // Function to delete a product: shows confirmation and removes from the list if confirmed
  const handleDelete = (sku: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(sku);
      setProducts(getProducts()); // Refresh the products list
    }
  };

  // JSX return: renders the page layout
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        currentPath="/inventory"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      {/* Main content */}
      <main className="p-4 sm:p-6 lg:ml-64 lg:p-8">
        {/* Mobile header */}
        <div className="flex items-center gap-4 mb-6 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-md bg-white shadow border"
          >
            <Menu className="w-5 h-5" />
          </button>

          <h1 className="text-lg font-semibold text-gray-900">
            Inventory
          </h1>
        </div>

        {/* Desktop header */}
        <div className="hidden lg:block mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">
            Inventory
          </h1>
          <p className="text-sm text-gray-500">
            Manage your product and track inventory levels
          </p>
        </div>

        {/* Main content area */}
        <div className="space-y-6">
          {/* Search bar  */}
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="flex items-center gap-1 flex-1">
              <Search className="text-sm w-5 h-5 text-blue-800" aria-label="search" />
              <input
                type="text"
                placeholder="search for products"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 border-gray-300 rounded-2xl border p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
              />
            </div>
            <button className="border rounded-xl bg-blue-800 text-white font-bold p-3 px-6 hover:bg-blue-700 transition-colors">
              Search
            </button>
          </div>
          {/* Table container with white background and border */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            {/* Inventory table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                {/* Table header */}
                <thead className="bg-gray-200 h-10">
                  <tr>
                    <th className="px-4 text-xs font-medium text-gray-500 uppercase text-left">
                      Name
                    </th>
                    <th className="px-4 text-xs font-medium text-gray-500 uppercase text-left">
                      SKU
                    </th>
                    <th className="px-4 text-xs font-medium text-gray-500 uppercase text-left">
                      Price
                    </th>
                    <th className="px-4 text-xs font-medium text-gray-500 uppercase text-left">
                      Quantity
                    </th>
                    <th className="px-4 text-xs font-medium text-gray-500 uppercase text-left">
                      Low Stock
                    </th>
                    <th className="px-4 text-xs font-medium text-gray-500 uppercase text-left">
                      Actions
                    </th>
                  </tr>
                </thead>
              {/* Table body with product rows */}
              <tbody className="bg-white divide-y divide-gray-200">
                {/* Map over filtered products to render each row */}
                {filteredProducts.map((product) => (
                  <tr key={product.sku}>
                    {/* Product name cell: shows input if editing, else text */}
                    <td className="px-4 py-4 text-sm font-medium text-gray-900">
                      {editingProduct === product.sku ? (
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) =>
                            setEditForm({ ...editForm, name: e.target.value })
                          }
                          className="w-full max-w-32 border rounded px-2 py-1 text-sm"
                        />
                      ) : (
                        product.name
                      )}
                    </td>
                    {/* SKU cell: always displays the SKU */}
                    <td className="px-4 py-4 text-sm text-gray-500">
                      {product.sku}
                    </td>
                    {/* Price cell: shows input if editing, else formatted price */}
                    <td className="px-4 py-4 text-sm text-gray-500">
                      {editingProduct === product.sku ? (
                        <input
                          type="number"
                          value={editForm.price}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              price: parseFloat(e.target.value) || 0,
                            })
                          }
                          className="w-20 border rounded px-2 py-1 text-sm"
                        />
                      ) : (
                        `$${product.price.toFixed(2)}`
                      )}
                    </td>
                    {/* Quantity cell: shows input if editing, else number */}
                    <td className="px-4 py-4 text-sm text-gray-500">
                      {editingProduct === product.sku ? (
                        <input
                          type="number"
                          value={editForm.quantity}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              quantity: parseInt(e.target.value) || 0,
                            })
                          }
                          className="w-16 border rounded px-2 py-1 text-sm"
                        />
                      ) : (
                        product.quantity
                      )}
                    </td>
                    {/* Low stock indicator: badge based on lowStock flag */}
                    <td className="px-4 py-4">
                      {product.lowStock ? (
                        <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">
                          Low
                        </span>
                      ) : (
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                          OK
                        </span>
                      )}
                    </td>
                    {/* Actions cell: buttons for edit/save/cancel/delete */}
                    <td className="px-4 py-4 text-sm font-medium">
                      {editingProduct === product.sku ? (
                        <div className="flex flex-col sm:flex-row gap-1">
                          {/* Save button: saves changes and exits edit mode */}
                          <button
                            onClick={handleSave}
                            className="text-green-600 hover:text-green-900"
                          >
                            Save
                          </button>
                          {/* Cancel button: exits edit mode without saving */}
                          <button
                            onClick={() => setEditingProduct(null)}
                            className="text-gray-600 hover:text-gray-900"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row gap-1">
                          {/* Edit button: starts editing the product */}
                          <button
                            onClick={() => handleEdit(product)}
                            className="text-indigo-600 hover:text-indigo-900"
                          >
                            Edit
                          </button>
                          {/* Delete button: only shown when not editing, deletes the product */}
                          <button
                            onClick={() => handleDelete(product.sku)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
