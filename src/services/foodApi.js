const BASE_URL = 'https://world.openfoodfacts.org'

// Fetch products by category
export async function getProductsByCategory(category, page = 1) {
  const response = await fetch(
    `${BASE_URL}/category/${category}/${page}.json`
  )
  const data = await response.json()
  return data
}

// Search products by name
export async function searchProductsByName(query, page = 1) {
  const response = await fetch(
    `${BASE_URL}/cgi/search.pl?search_terms=${query}&json=true&page=${page}`
  )
  const data = await response.json()
  return data
}

// Get product details by barcode
export async function getProductByBarcode(barcode) {
  const response = await fetch(
    `${BASE_URL}/api/v0/product/${barcode}.json`
  )
  const data = await response.json()
  return data
}

// Fetch list of categories
export async function getCategories() {
  const response = await fetch(
    `${BASE_URL}/categories.json`
  )
  const data = await response.json()
  return data
}