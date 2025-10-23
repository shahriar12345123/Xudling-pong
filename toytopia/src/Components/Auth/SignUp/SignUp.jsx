import React, { useContext, useState } from "react";
import { FaUser, FaEnvelope, FaLock, FaImage } from "react-icons/fa";
import { useNavigate } from "react-router";
import { sendEmailVerification } from 'firebase/auth';
import Swal from 'sweetalert2';
import { AuthContext } from "../../../Context/AuthContext";

const SignUp = () => {

    const { createUser, updateUser } = useContext(AuthContext);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const photo = form.image.value;
        const email = form.email.value;
        const password = form.password.value;

        setError("");


        if (password.length < 8) {
            Swal.fire("Error", "Password must be at least 8 characters", "error");
            return;
        }
        if (!/[A-Z]/.test(password)) {
            Swal.fire("Error", "Password must contain at least one uppercase letter", "error");
            return;
        }
        if (!/[a-z]/.test(password)) {
            Swal.fire("Error", "Password must contain at least one lowercase letter", "error");
            return;
        }


        createUser(email, password)
            .then((result) => {
                const user = result.user;

                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        sendEmailVerification(user)
                            .then(() => {

                                Swal.fire(
                                    "Registration Successful!",
                                    "Please check your email and verify it before logging in.",
                                    "success"
                                ).then(() => {
                                    form.reset();
                                    navigate("/login");
                                });
                            })
                            .catch((error) => {
                                Swal.fire("Email Error", error.message, "error");
                            });
                    })
                    .catch((error) => {
                        Swal.fire("Update Error", error.message, "error");
                    });
            })
            .catch((error) => {
                const errorMessage = error.message;
                setError(errorMessage);
            });
    };
    return (
        <div className="min-h-screen  from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-4">
            <div className="bg-white/30 backdrop-blur-lg shadow-lg rounded-2xl p-8 w-full max-w-md border border-white/40">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                    Create Account
                </h2>
                <form onSubmit={handleRegister} className="space-y-4">
                    {/* Name */}
                    <div className="relative">
                        <FaImage className="absolute top-3 left-3 text-gray-400" />
                        <input
                            type="text"
                            name="image"
                            placeholder="Image Upload"
                            className="w-full pl-10 pr-4 py-2 rounded-md bg-white/70 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>
                    <div className="relative">
                        <FaUser className="absolute top-3 left-3 text-gray-400" />
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            className="w-full pl-10 pr-4 py-2 rounded-md bg-white/70 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    {/* Email */}
                    <div className="relative">
                        <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            className="w-full pl-10 pr-4 py-2 rounded-md bg-white/70 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    {/* Password */}
                    <div className="relative">
                        <FaLock className="absolute top-3 left-3 text-gray-400" />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            className="w-full pl-10 pr-4 py-2 rounded-md bg-white/70 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full  from-blue-500 to-purple-600 text-gray-700 font-semibold py-2 rounded-md shadow-md hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                    >
                        Sign Up
                    </button>
                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                </form>

                <p className="text-center text-gray-600 text-sm mt-4">
                    Already have an account?{" "}
                    <a href="/login" className="text-blue-600 hover:underline font-medium">
                        Login
                    </a>
                </p>
            </div>
        </div>
    );
};

export default SignUp;
