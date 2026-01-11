import React from 'react'
import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
   <div className="py-30 flex flex-col items-center justify-center bg-dark text-white">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl mb-6">Page not found</p>
      <Link to="/home" className="text-orange-500 hover:underline">
        Go back home
      </Link>
    </div>
  )
}

export default NotFoundPage