import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

function Signup() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = (e) => {
        e.preventDefault();

        const userData = { name, email, password };

        localStorage.setItem("user", JSON.stringify(userData));

        alert("Account created! Please login.");

        navigate("/");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-700">

            <div className="bg-white p-10 rounded-xl shadow-xl w-96">

                <h2 className="text-3xl font-bold text-center mb-6 text-purple-700">
                    Sign Up
                </h2>

                <form onSubmit={handleSignup} className="flex flex-col gap-4">

                    <input
                        type="text"
                        placeholder="Name"
                        className="border p-3 rounded"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        className="border p-3 rounded"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="border p-3 rounded"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button
                        type="submit"
                        className="bg-purple-600 text-white p-3 rounded hover:bg-purple-700"
                    >
                        Create Account
                    </button>

                </form>

                <p className="mt-4 text-center">
                    Already have an account?{" "}
                    <Link to="/" className="text-blue-600 font-semibold">
                        Login
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Signup;