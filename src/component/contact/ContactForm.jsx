import React, { useRef } from 'react';
import emailjs from "@emailjs/browser";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ContactForm = () => {
    const ref = useRef();
    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs
            .sendForm('service_7rulznn', 'template_nrqrtkb', ref.current, {
                publicKey: 't1FY4jgpMfqsGVWS-',
            })
            .then(() => {
                toast.success("Email sent successfully!");
                ref.current.reset();
            })
            .catch((err) => {
                console.log("error", err);
                toast.error("Failed to send message. Try again!");
            });
    };

    return (
        <div className="bg-white shadow-lg rounded-2xl p-8 lg:p-10" data-aos="fade-left">
            <h3 className="text-2xl text-[#D4AF37] font-medium mb-6">Send us a message</h3>

            <form ref={ref} onSubmit={handleSubmit} className="space-y-6">
                <input
                    type="text"
                    name="firstName"
                    required
                    placeholder="Full Name"
                    className="w-full px-4 py-3 border border-gray-300 bg-gray-100 rounded-lg focus:outline-2 focus:outline-[#D4AF37]"
                />
                <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email"
                    className="w-full px-4 py-3 border rounded-lg border-gray-300 bg-gray-100 focus:outline-2 focus:outline-[#D4AF37]"
                />
                <textarea
                    name="message"
                    rows="6"
                    placeholder="Message"
                    className="w-full px-4 py-3 border rounded-lg border-gray-300 bg-gray-100 focus:outline-2 focus:outline-[#D4AF37]"
                />
                <button
                    type="submit"
                    className="w-full px-6 py-3 bg-[#1c1c1c] text-white rounded-lg hover:bg-[#D4AF37] hover:text-[#1c1c1c] transition-colors duration-300"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
};

export default ContactForm;