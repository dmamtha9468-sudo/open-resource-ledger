import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (storedUser && storedUser.email === email && storedUser.password === password) {
            localStorage.setItem("loggedIn", "true");
            navigate("/discover");
        } else {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-700">

            <div className="bg-white p-10 rounded-xl shadow-xl w-96">

                <h2 className="text-3xl font-bold text-center mb-6 text-purple-700">
                    Login
                </h2>

                <form onSubmit={handleLogin} className="flex flex-col gap-4">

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
                        Login
                    </button>

                </form>

                <p className="mt-4 text-center">
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-blue-600 font-semibold">
                        Sign Up
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;