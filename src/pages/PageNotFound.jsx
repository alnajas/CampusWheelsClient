import React from 'react'

import { Button } from "flowbite-react";
import { Link } from 'react-router-dom';

function PageNotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-4"
      
    >
      <div
        className="bg-white/50 backdrop-blur-md rounded-xl p-8 max-w-md shadow-lg"
      >
        <h1 className="text-6xl font-bold text-indigo-700 mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-gray-700 mb-6">
          Oops! The page you are looking for does not exist. It might have been moved or deleted.
        </p>
    <div className='text-center'>
            <Link to="/">
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
            Go Back Home
          </Button>
        </Link>
    </div>
      </div>
    </div>
  )
}

export default PageNotFound
