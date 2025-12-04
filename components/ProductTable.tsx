"use client"

import type { Product } from "@/types/product"

interface ProductTableProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

export default function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      onDelete(id)
    }
  }

  if (products.length === 0) {
    return (
      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-12 text-center">
        <p className="text-slate-400 text-lg">No products yet. Add your first product to get started!</p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-800/50">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700 bg-slate-900/50">
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Product Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Category</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Price</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Quantity</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Total Value</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-slate-700 transition-colors hover:bg-slate-700/30">
                <td className="px-6 py-4 text-sm font-medium text-white">{product.name}</td>
                <td className="px-6 py-4 text-sm text-slate-300">
                  <span className="inline-block rounded-full bg-slate-700 px-3 py-1 text-xs font-medium text-slate-100">
                    {product.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-300">₹{product.price.toFixed(2)}</td>
                <td className="px-6 py-4 text-sm text-slate-300">
                  <span
                    className={`font-semibold ${
                      product.quantity < 50
                        ? "text-red-400"
                        : product.quantity < 100
                          ? "text-yellow-400"
                          : "text-green-400"
                    }`}
                  >
                    {product.quantity}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-blue-400">
                  ₹{(product.price * product.quantity).toFixed(2)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit(product)}
                      className="inline-flex items-center gap-1 rounded-md bg-blue-600/20 px-3 py-1.5 text-sm font-medium text-blue-400 transition-all hover:bg-blue-600/30 active:scale-95"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="inline-flex items-center gap-1 rounded-md bg-red-600/20 px-3 py-1.5 text-sm font-medium text-red-400 transition-all hover:bg-red-600/30 active:scale-95"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
