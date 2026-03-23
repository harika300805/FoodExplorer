import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { getProductsByCategory, searchProductsByName, getProductByBarcode } from '../services/foodApi'

const CATEGORIES = [
  'snacks', 'beverages', 'dairy', 'breads', 'cereals',
  'fruits', 'vegetables', 'meats', 'seafood', 'desserts'
]

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(null)
  const [nameQuery, setNameQuery] = useState('')
  const [barcodeQuery, setBarcodeQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('snacks')
  const [sortOption, setSortOption] = useState('none')
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    fetchByCategory(selectedCategory, 1, false)
  }, [selectedCategory])

  async function fetchByCategory(category, pageNum, append) {
    try {
      append ? setLoadingMore(true) : setLoading(true)
      setError(null)
      const data = await getProductsByCategory(category, pageNum)
      const newProducts = data.products || []
      setProducts(prev => append ? [...prev, ...newProducts] : newProducts)
      setHasMore(newProducts.length > 0)
    } catch {
      setError('Failed to fetch products. Please try again.')
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }

  async function handleNameSearch(e) {
    e.preventDefault()
    if (!nameQuery.trim()) return fetchByCategory(selectedCategory, 1, false)
    try {
      setLoading(true)
      setError(null)
      setHasMore(false)
      const data = await searchProductsByName(nameQuery)
      setProducts(data.products || [])
    } catch {
      setError('Search failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleBarcodeSearch(e) {
    e.preventDefault()
    if (!barcodeQuery.trim()) return fetchByCategory(selectedCategory, 1, false)
    try {
      setLoading(true)
      setError(null)
      setHasMore(false)
      const data = await getProductByBarcode(barcodeQuery)
      if (data.product) {
        setProducts([{ ...data.product, code: barcodeQuery }])
      } else {
        setError('No product found for this barcode.')
        setProducts([])
      }
    } catch {
      setError('Barcode search failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleLoadMore() {
    const nextPage = page + 1
    setPage(nextPage)
    fetchByCategory(selectedCategory, nextPage, true)
  }

  function getSortedProducts() {
    const sorted = [...products]
    if (sortOption === 'name-az') {
      sorted.sort((a, b) => (a.product_name || '').localeCompare(b.product_name || ''))
    } else if (sortOption === 'name-za') {
      sorted.sort((a, b) => (b.product_name || '').localeCompare(a.product_name || ''))
    } else if (sortOption === 'grade-asc') {
      sorted.sort((a, b) => (a.nutrition_grades || 'z').localeCompare(b.nutrition_grades || 'z'))
    } else if (sortOption === 'grade-desc') {
      sorted.sort((a, b) => (b.nutrition_grades || 'z').localeCompare(a.nutrition_grades || 'z'))
    }
    return sorted
  }

  const displayedProducts = getSortedProducts()

  return (
    <main className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">🛒 Food Products</h1>

      {/* Search Bars */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <form onSubmit={handleNameSearch} className="flex gap-2 flex-1">
          <input
            type="text"
            placeholder="🔍 Search by name..."
            value={nameQuery}
            onChange={(e) => setNameQuery(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
            Search
          </button>
        </form>

        <form onSubmit={handleBarcodeSearch} className="flex gap-2 flex-1">
          <input
            type="text"
            placeholder="📦 Search by barcode..."
            value={barcodeQuery}
            onChange={(e) => setBarcodeQuery(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
            Search
          </button>
        </form>
      </div>

      {/* Category Filter & Sort */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value)
            setPage(1)
            setNameQuery('')
            setBarcodeQuery('')
          }}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
        >
          <option value="none">Sort By</option>
          <option value="name-az">Name A-Z</option>
          <option value="name-za">Name Z-A</option>
          <option value="grade-asc">Grade (Best First)</option>
          <option value="grade-desc">Grade (Worst First)</option>
        </select>
      </div>

      {/* Loading & Error */}
      {loading && (
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-500 text-lg animate-pulse">Loading products...</p>
        </div>
      )}
      {error && (
        <div className="flex justify-center items-center h-64">
          <p className="text-red-500 text-lg">{error}</p>
        </div>
      )}

      {/* Product Grid */}
      {!loading && !error && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayedProducts.map((product) => (
              <ProductCard key={product.code} product={product} />
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="flex justify-center mt-10">
              <button
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="bg-green-600 text-white px-8 py-3 rounded-full hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                {loadingMore ? 'Loading...' : 'Load More'}
              </button>
            </div>
          )}
        </>
      )}
    </main>
  )
}

export default Home