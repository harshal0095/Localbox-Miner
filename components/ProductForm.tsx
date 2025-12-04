"use client"

import type React from "react"

import { useState, useEffect } from "react"
import type { Product } from "@/types/product"

interface ProductFormProps {
  product: Product | null
  onSubmit: (product: Product) => void
  onCancel: () => void
}

const CATEGORIES = ["Electronics", "Accessories", "Software", "Hardware", "Other"]

export default function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const [formData, setFormData] = useState<Omit<Product, "id">>({
    name: "",
    price: 0,
    quantity: 0,
    category: "Electronics",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price,
        quantity: product.quantity,
        category: product.category,
      })
    }
  }, [product])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required"
    }
    if (formData.price <= 0) {
      newErrors.price = "Price must be greater than 0"
    }
    if (formData.quantity < 0) {
      newErrors.quantity = "Quantity cannot be negative"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    if (product) {
      onSubmit({ ...formData, id: product.id })
    } else {
      onSubmit({ ...formData, id: "" })
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" || name === "quantity" ? Number.parseFloat(value) || 0 : value,
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-lg bg-slate-800 border border-slate-700 p-6 shadow-xl">
        <h2 className="text-xl font-bold text-white mb-6">{product ? "Edit Product" : "Add New Product"}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Product Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              className={`w-full rounded-lg bg-slate-700/50 px-4 py-2 text-white placeholder-slate-500 border transition-colors focus:outline-none focus:border-blue-500 ${
                errors.name ? "border-red-500" : "border-slate-600"
              }`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-700/50 px-4 py-2 text-white border border-slate-600 transition-colors focus:outline-none focus:border-blue-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Price (INR) *</label>
            <input
              type="number"
              name="price"
              value={formData.price || ""}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={`w-full rounded-lg bg-slate-700/50 px-4 py-2 text-white placeholder-slate-500 border transition-colors focus:outline-none focus:border-blue-500 ${
                errors.price ? "border-red-500" : "border-slate-600"
              }`}
            />
            {errors.price && <p className="mt-1 text-sm text-red-400">{errors.price}</p>}
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Quantity *</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity || ""}
              onChange={handleChange}
              placeholder="0"
              min="0"
              className={`w-full rounded-lg bg-slate-700/50 px-4 py-2 text-white placeholder-slate-500 border transition-colors focus:outline-none focus:border-blue-500 ${
                errors.quantity ? "border-red-500" : "border-slate-600"
              }`}
            />
            {errors.quantity && <p className="mt-1 text-sm text-red-400">{errors.quantity}</p>}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 rounded-lg border border-slate-600 bg-slate-700/30 px-4 py-2 font-medium text-slate-300 transition-all hover:bg-slate-700/50 active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-all hover:bg-blue-700 active:scale-95"
            >
              {product ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
