"use client"

import { useState, useEffect } from "react"
import ProductTable from "@/components/ProductTable"
import ProductForm from "@/components/ProductForm"
import type { Product } from "@/types/product"

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  // Load products from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("products")
    if (stored) {
      setProducts(JSON.parse(stored))
    } else {
      // Initialize with sample data
      const sampleProducts = [
        {
          id: "1",
          name: "Wireless Mouse",
          price: 1999,
          quantity: 150,
          category: "Electronics",
        },
        {
          id: "2",
          name: "Mechanical Keyboard",
          price: 5999,
          quantity: 75,
          category: "Electronics",
        },
        {
          id: "3",
          name: "USB-C Cable",
          price: 899,
          quantity: 300,
          category: "Accessories",
        },
      ]
      setProducts(sampleProducts)
      localStorage.setItem("products", JSON.stringify(sampleProducts))
    }
  }, [])

  // Save products to localStorage whenever they change
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem("products", JSON.stringify(products))
    }
  }, [products])

  const handleAddProduct = (product: Product) => {
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === product.id ? product : p)))
      setEditingProduct(null)
    } else {
      setProducts([...products, { ...product, id: Date.now().toString() }])
    }
    setIsFormOpen(false)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setIsFormOpen(true)
  }

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const handleOpenForm = () => {
    setEditingProduct(null)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingProduct(null)
  }

  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0)
  const totalProducts = products.length
  const totalQuantity = products.reduce((sum, p) => sum + p.quantity, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Product Inventory</h1>
              <p className="mt-2 text-slate-400">Manage your products with real-time updates</p>
            </div>
            <button
              onClick={handleOpenForm}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-all hover:bg-blue-700 active:scale-95"
            >
              <span>+</span> Add Product
            </button>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="border-b border-slate-700 bg-slate-900/30 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-slate-800/50 p-4 border border-slate-700">
              <p className="text-sm text-slate-400">Total Products</p>
              <p className="text-2xl font-bold text-white mt-1">{totalProducts}</p>
            </div>
            <div className="rounded-lg bg-slate-800/50 p-4 border border-slate-700">
              <p className="text-sm text-slate-400">Total Quantity</p>
              <p className="text-2xl font-bold text-white mt-1">{totalQuantity}</p>
            </div>
            <div className="rounded-lg bg-slate-800/50 p-4 border border-slate-700">
              <p className="text-sm text-slate-400">Total Value</p>
              <p className="text-2xl font-bold text-white mt-1">₹{totalValue.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {isFormOpen && <ProductForm product={editingProduct} onSubmit={handleAddProduct} onCancel={handleCloseForm} />}

        <ProductTable products={products} onEdit={handleEditProduct} onDelete={handleDeleteProduct} />
      </main>
    </div>
  )
}
