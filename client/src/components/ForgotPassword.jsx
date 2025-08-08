import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [isSending, setIsSending] = useState(false);
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        setIsSending(true);
        setMessage("");
        setError("");

        try {
            const response = await fetch("http://localhost:3000/forgot-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to send reset email");
            }

            setMessage("Password reset link has been sent to your email.");
            // Optionally navigate to verification or show verification component
            // navigate('/verification');

        } catch (err) {
            setError(err.message || "An error occurred. Please try again.");
        } finally {
            setIsSending(false);
        }
    }

    return (
        <div className="flex flex-col items-center gap-4 mt-10">
            <h1 className="text-2xl font-bold">Forgot Password</h1>
            <p className="text-gray-600">Please enter your email to reset your password</p>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 items-center bg-gray-100 mb-3 rounded p-6 w-full max-w-md">
                <div className="w-full">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                    </label>
                    <input
                        id="email"
                        className="p-3 border border-gray-300 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your email"
                        type="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isSending}
                    />
                </div>

                <button 
                    type="submit" 
                    className="w-full p-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:bg-blue-400"
                    disabled={isSending}
                >
                    {isSending ? "Sending..." : "Submit"}
                </button>
                
                {message && <p className="text-green-600 text-center">{message}</p>}
                {error && <p className="text-red-600 text-center">{error}</p>}
            </form>
            
            <Link 
                to="/signIn" 
                className="text-blue-600 hover:text-blue-800 transition-colors"
            >
                Back to Login
            </Link>
        </div>
    );
}