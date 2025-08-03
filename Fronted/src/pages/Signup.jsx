import React, { useState } from 'react';
import axios from 'axios';

function Signup() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:8000/signup/", formData);
            alert("Signup Successful");
            console.log(res.data);
        } catch (err) {
            console.error(err.response?.data || err.message);
            alert("Signup Failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-lg rounded-xl flex flex-col md:flex-row w-full max-w-5xl overflow-hidden">
                {/* Left side image */}
                <div className="md:w-1/2">
                    <img
                        src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80"
                        alt="Restaurant"
                        className="h-full w-full object-cover"
                    />
                </div>

                {/* Right side form */}
                <div className="p-8 md:w-1/2">
                    <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Signup</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                            placeholder="Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        <input
                            className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                            placeholder="Email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        <input
                            className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                            placeholder="Password"
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                        <button
                            type="submit"
                            className="w-full bg-yellow-500 text-white py-3 rounded-md font-semibold hover:bg-yellow-600 transition"
                        >
                            Signup
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Signup;
