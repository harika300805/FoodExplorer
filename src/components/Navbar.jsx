import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-green-600 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-wide">
          🥦 Food Explorer
        </Link>
        <p className="text-sm text-green-100">Powered by OpenFoodFacts</p>
      </div>
    </nav>
  )
}

export default Navbar