import React from 'react'
import { FaRegEnvelope } from "react-icons/fa";
import { HiOutlineLockClosed } from "react-icons/hi";
import { Link } from 'react-router-dom'


const ForgotPassword = () => {
    return (
        <>
            <div className="min-h-screen py-20 flex items-center justify-center bg-[#f6f2ec] px-6">
                <div className="w-full max-w-md   bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 ">

                    <div className="bg-[#1c1c1c] text-center p-6">
                        <h1 className="text-[#D4AF37] tracking-wide text-2xl font-light">
                            AKOYA LUXURY LAUNDRY
                        </h1>
                        <div className=" mt-2 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
                        <p className="text-gray-300 text-sm mt-2">Reset Your Password</p>
                    </div>

                    <div className="p-8">
                        <div className="text-center mb-6">
                            <div className="h-16 w-16 mx-auto bg-[#D4AF37]/20 rounded-full flex items-center justify-center mb-4">
                                <HiOutlineLockClosed className='w-8 h-8 text-[#D4AF37]' />
                            </div>
                            <h3 className="text-xl font-medium text-gray-900 mb-2">Forgot Password?</h3>
                            <p className="text-gray-600 text-sm">Enter your email address and we'll send you a verification code to reset your password.</p>
                        </div>
                        <div className="mb-6">
                            <label className=" block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <div className="relative ">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ">
                                    <FaRegEnvelope className='w-5 h-5 text-gray-400 ' />
                                </span>

                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className="w-full pl-12 pr-4 py-2 border bo border-gray-300 focus:border-[#D4AF37]  rounded-lg focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition  duration-200" />
                            </div>

                            <button className="mt-6 w-full bg-[#D4AF37] hover:bg-[#C9A227] transition text-white py-3 rounded-lg font-semibold transition duration-300">
                                Send Reset Code
                            </button>

                            <div className="mt-6">
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-gray-300"></div>
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className='px-2 bg-white text-gray-500'>Remember your password?</span>
                                    </div>
                                </div>
                                <div className="mt-6 text-center">
                                    <Link to="/signup" className="text-[#D4AF37] font-medium hover:text-yellow-600 border-b  border-transparent hover:border-[#D4AF37] transition duration-200">Back to Sign In
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </>
    )
}

export default ForgotPassword