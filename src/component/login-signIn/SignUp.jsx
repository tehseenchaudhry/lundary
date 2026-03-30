import React from 'react'
import { FaRegUser } from "react-icons/fa";
import { FaRegEnvelope } from "react-icons/fa";
import { HiOutlineLockClosed } from "react-icons/hi";
import { FaCheck } from "react-icons/fa6";
import { IoIosCall } from "react-icons/io";
import { Link } from 'react-router-dom'

const Signup = () => {
    return (
        <>
            <div className="min-h-screen py-20 flex items-center justify-center bg-[#f6f2ec] px-6">
                <div className="w-full max-w-md   bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 ">

                    <div className="bg-[#1c1c1c] text-center p-6">
                        <h1 className="text-[#D4AF37] tracking-wide text-2xl font-light">
                            AKOYA LUXURY LAUNDRY
                        </h1>
                        <div className=" mt-2 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
                        <p className="text-gray-300 text-sm mt-2">Create your premium account</p>
                    </div>

                    <div className="p-8">

                        <form action="">
                            <div className="mb-6">
                                <label className=" block text-sm font-medium text-gray-700 mb-1">Full Name </label>
                                <div className="relative ">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ">
                                        <FaRegUser className='w-4 h-4 text-gray-400 ' />
                                    </span>

                                    <input
                                        type="email"
                                        placeholder="Enter your full name"
                                        className="w-full pl-12 pr-4 py-2 border bo border-gray-300  focus:border-[#D4AF37]  rounded-lg focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition  duration-200" />
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className=" block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <div className="relative ">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ">
                                        <FaRegEnvelope className='w-4 h-4 text-gray-400 ' />
                                    </span>

                                    <input
                                        type="email"
                                        placeholder="Email address"
                                        className="w-full pl-12 pr-4 py-2 border bo border-gray-300 focus:border-[#D4AF37]  rounded-lg focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition  duration-200" />
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                <div className="relative w-full">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <HiOutlineLockClosed className='fount-bold w-5 h-5 text-gray-400 ' />
                                    </span>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full pl-12 pr-4 py-2 border bo border-gray-300 focus:border-[#D4AF37]  rounded-lg focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition  duration-200" />
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className=" block text-sm font-medium text-gray-700 mb-1">Conform Password </label>
                                <div className="relative ">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ">
                                        <FaCheck className='w-4 h-4 text-gray-400 ' />
                                    </span>

                                    <input
                                        type="email"
                                        placeholder="••••••••"
                                        className="w-full pl-12 pr-4 py-2 border bo border-gray-300 focus:border-[#D4AF37]  rounded-lg focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition  duration-200" />
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className=" block text-sm font-medium text-gray-700 mb-1">WhatsApp Phone Number  </label>
                                <div className="relative ">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ">
                                        <IoIosCall className='w-5 h-5 text-gray-400 ' />
                                    </span>

                                    <input
                                        type="email"
                                        placeholder="+1234567890"
                                        className="w-full pl-12 pr-4 py-2 border bo border-gray-300 focus:border-[#D4AF37]  rounded-lg focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition  duration-200" />
                                </div>
                            </div>

                            <div className="flex items-center  mb-6 text-sm">
                                <input type="checkbox" name="" id="" className='h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37]  border border-gray-300 round' />
                                <label className='ml-2 mr-1 block text-gray-700 text-sm'>I agree to the</label>
                                <Link to='/forgot' className='text-sm text-[#D4AF37]  hover:text-yellow-600'>terms and conditions</Link>
                            </div>
                        </form>

                        <button className="w-full bg-[#D4AF37] hover:bg-[#C9A227] transition text-white py-3 rounded-lg font-semibold">
                            Create Account
                        </button>

                        <div className="mt-6  flex  justify-center">
                            <label className='mr-1 block text-gray-700 text-sm'>Already have an account?</label>
                            <Link to="/login" className="text-[#D4AF37] font-medium hover:text-yellow-600 border-b  border-transparent hover:border-[#D4AF37] transition duration-200">  Sign in
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Signup