import { useState } from "react";

export default function PostResources() {

    const [form, setForm] = useState({
        resource: "",
        quantity: "",
        location: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await fetch("http://localhost:5000/resources", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });

            alert("Resource posted successfully!");

        } catch {
            alert("Demo mode: Resource submitted!");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-emerald-200">

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-2xl rounded-2xl p-10 w-[420px]"
            >

                <h2 className="text-3xl font-bold mb-6 text-center">
                    Post a Resource
                </h2>

                <input
                    placeholder="Resource Name"
                    className="w-full border p-3 rounded-lg mb-4"
                    onChange={(e) => setForm({ ...form, resource: e.target.value })}
                />

                <input
                    placeholder="Quantity"
                    className="w-full border p-3 rounded-lg mb-4"
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                />

                <input
                    placeholder="Location"
                    className="w-full border p-3 rounded-lg mb-6"
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                />

                <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
                    Submit Resource
                </button>

            </form>

        </div>
    );
}