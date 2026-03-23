import { useNavigate } from 'react-router-dom'

const gradeColors = {
  a: 'bg-green-500',
  b: 'bg-lime-400',
  c: 'bg-yellow-400',
  d: 'bg-orange-400',
  e: 'bg-red-500',
}

function ProductCard({ product }) {
  const navigate = useNavigate()

  const name = product.product_name || 'Unknown Product'
  const image = product.image_url || 'https://placehold.co/300x200?text=No+Image'
  const category = product.categories_tags?.[0]?.replace('en:', '') || 'Uncategorized'
  const ingredients = product.ingredients_text || 'No ingredients listed'
  const grade = product.nutrition_grades?.toLowerCase()

  return (
    <div
      onClick={() => navigate(`/product/${product.code}`)}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden flex flex-col"
    >
      {/* Product Image */}
      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover"
        onError={(e) => e.target.src = 'https://placehold.co/300x200?text=No+Image'}
      />

      {/* Product Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h2 className="font-bold text-gray-800 text-lg leading-tight line-clamp-2">{name}</h2>

        <p className="text-sm text-gray-500 capitalize">📂 {category}</p>

        <p className="text-sm text-gray-600 line-clamp-2">
          🧪 {ingredients}
        </p>

        {/* Nutrition Grade Badge */}
        <div className="mt-auto pt-2">
          {grade ? (
            <span className={`${gradeColors[grade] || 'bg-gray-400'} text-white text-xs font-bold px-3 py-1 rounded-full uppercase`}>
              Grade {grade}
            </span>
          ) : (
            <span className="bg-gray-300 text-gray-600 text-xs font-bold px-3 py-1 rounded-full">
              No Grade
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard