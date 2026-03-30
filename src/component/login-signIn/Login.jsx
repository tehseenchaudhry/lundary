import React from 'react'
import { FaRegEnvelope } from "react-icons/fa";
import { HiOutlineLockClosed } from "react-icons/hi";
import { Link } from 'react-router-dom'

const Login = () => {
    return (
        <>
            <div className="min-h-screen py-20 flex items-center justify-center bg-[#f6f2ec] px-6">
                <div className="w-full max-w-md   bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 ">
                    <div className="bg-[#1c1c1c] text-center p-6">
                        <h1 className="text-[#D4AF37] tracking-wide text-2xl font-light">
                            AKOYA LUXURY LAUNDRY
                        </h1>
                        <div className=" mt-2 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
                        <p className="text-gray-300 text-sm mt-2">Sign in to your account</p>
                    </div>

                    <div className="p-8 space-y-5">
                        <form action="">
                            <div className="mb-6">
                                <label className=" block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <div className="relative ">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ">
                                        <FaRegEnvelope className='w-5 h-5 text-gray-400 ' />
                                    </span>

                                    <input
                                        type="email"
                                        required
                                        placeholder="Email address"
                                        className="w-full pl-12 pr-4 py-2 border bo border-gray-300 focus:border-[#D4AF37]  rounded-lg focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition  duration-200" />
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                <div className="relative w-full">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <HiOutlineLockClosed className='fount-bold w-6 h-6 text-gray-400 ' />
                                    </span>
                                    <input
                                        type="password"
                                        required
                                        placeholder="••••••••"
                                        className="w-full pl-12 pr-4 py-2 border bo border-gray-300 focus:border-[#D4AF37]  rounded-lg focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition  duration-200" />
                                </div>
                            </div>

                            <div className="flex items-center justify-between mb-6 text-sm">
                                <div className="flex items-center">
                                    <input type="checkbox" name="" id="" className='h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37]  border border-gray-300 round' />
                                    <label className='ml-2 block text-gray-700 text-sm'>Remember me</label>
                                </div>
                                <div className="text-sm">
                                    <Link to='/forgot' className='font-medium text-[#D4AF37]  hover:text-yellow-600'>Forgot Password?</Link>
                                </div>
                            </div>
                             <button className="w-full bg-[#D4AF37] hover:bg-[#C9A227] transition text-white py-3 rounded-lg font-semibold">
                            Sign in
                        </button>
                        </form>

                        <div className="mt-6">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-300"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className='px-2 bg-white text-gray-500'>New to AKOYA?</span>
                                </div>
                            </div>
                            <div className="mt-6 text-center">
                                <Link to="/signup" className="text-[#D4AF37] font-medium hover:text-yellow-600 border-b  border-transparent hover:border-[#D4AF37] transition duration-200"> Create your account
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Login