import React from 'react'
import '@/app/globals.css';

export default function Login() {
  return (
    <div className='max-w-5xl mx-auto border border-red-500'>
        <div className='max-w-3xl mx-auto h-[50vh] border border-green-600 icon-neo'>
            <h1 className='font-bold text-3xl text-orange-500 text-center mb-5'>Login Page</h1>
            <hr className='text-purple-600 m-5' /> 
            <form>
                <label>Email</label>
                <input
              id="email"
              type="email"
              className="w-full p-4 border rounded-lg border-purple-700 focus:outline-none focus:border-orange-500"
              autoComplete="email"
              required
            />
            
            </form>
        </div>
      Login page
    </div>
  )
}
