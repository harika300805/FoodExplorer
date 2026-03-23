import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductByBarcode } from '../services/foodApi'

const gradeColors = {
  a: 'bg-green-500',
  b: 'bg-lime-400',
  c: 'bg-yellow-400',
  d: 'bg-orange-400',
  e: 'bg-red-500',
}

function ProductDetail() {
  const { barcode } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true)
        const data = await getProductByBarcode(barcode)
        if (data.product) {
          setProduct(data.product)
        } else {
          setError('Product not found.')
        }
      } catch {
        setError('Failed to load product.')
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [barcode])

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-500 text-lg animate-pulse">Loading product...</p>
    </div>
  )

  if (error) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-red-500 text-lg">{error}</p>
    </div>
  )

  const grade = product.nutrition_grades?.toLowerCase()
  const nutriments = product.nutriments || {}
  const labels = product.labels_tags || []

  return (
    <main className="max-w-5xl mx-auto px-6 py-8">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-green-600 hover:text-green-800 font-semibold transition"
      >
        ← Back to Products
      </button>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row">

          {/* Product Image */}
          <div className="md:w-1/3 bg-gray-50 flex items-center justify-center p-6">
            <img
              src={product.image_url || 'https://placehold.co/300x300?text=No+Image'}
              alt={product.product_name}
              className="max-h-72 object-contain rounded-xl"
              onError={(e) => e.target.src = 'https://placehold.co/300x300?text=No+Image'}
            />
          </div>

          {/* Basic Info */}
          <div className="md:w-2/3 p-8 flex flex-col gap-4">
            <h1 className="text-3xl font-bold text-gray-800">
              {product.product_name || 'Unknown Product'}
            </h1>

            <p className="text-gray-500 capitalize">
              📂 {product.categories_tags?.[0]?.replace('en:', '') || 'Uncategorized'}
            </p>

            {/* Nutrition Grade */}
            {grade && (
              <div className="flex items-center gap-3">
                <span className="text-gray-600 font-semibold">Nutrition Grade:</span>
                <span className={`${gradeColors[grade] || 'bg-gray-400'} text-white text-sm font-bold px-4 py-1 rounded-full uppercase`}>
                  Grade {grade}
                </span>
              </div>
            )}

            {/* Labels */}
            {labels.length > 0 && (
              <div>
                <p className="text-gray-600 font-semibold mb-2">🏷️ Labels:</p>
                <div className="flex flex-wrap gap-2">
                  {labels.slice(0, 8).map((label) => (
                    <span
                      key={label}
                      className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full capitalize"
                    >
                      {label.replace('en:', '').replace(/-/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-8 flex flex-col gap-8 border-t border-gray-100">

          {/* Ingredients */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-3">🧪 Ingredients</h2>
            <p className="text-gray-600 leading-relaxed">
              {product.ingredients_text || 'No ingredients information available.'}
            </p>
          </div>

          {/* Nutritional Values */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">📊 Nutritional Values</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: 'Energy', value: nutriments['energy-kcal_100g'], unit: 'kcal' },
                { label: 'Fat', value: nutriments['fat_100g'], unit: 'g' },
                { label: 'Saturated Fat', value: nutriments['saturated-fat_100g'], unit: 'g' },
                { label: 'Carbohydrates', value: nutriments['carbohydrates_100g'], unit: 'g' },
                { label: 'Sugars', value: nutriments['sugars_100g'], unit: 'g' },
                { label: 'Proteins', value: nutriments['proteins_100g'], unit: 'g' },
                { label: 'Salt', value: nutriments['salt_100g'], unit: 'g' },
                { label: 'Fiber', value: nutriments['fiber_100g'], unit: 'g' },
              ].map(({ label, value, unit }) => (
                <div key={label} className="bg-gray-50 rounded-xl p-4 text-center">
                  <p className="text-sm text-gray-500 mb-1">{label}</p>
                  <p className="text-lg font-bold text-gray-800">
                    {value !== undefined ? `${value}${unit}` : 'N/A'}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </main>
  )
}

export default ProductDetail