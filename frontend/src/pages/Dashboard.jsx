export default function Dashboard() {

    return (
        <div className="min-h-screen bg-gray-100 p-10">

            <h1 className="text-4xl font-bold text-center mb-10">
                🌍 Impact Dashboard
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                <div className="bg-white shadow-xl rounded-2xl p-8">
                    <h2 className="text-xl font-semibold">Resources Shared</h2>
                    <p className="text-4xl mt-4 text-green-600">24</p>
                </div>

                <div className="bg-white shadow-xl rounded-2xl p-8">
                    <h2 className="text-xl font-semibold">Waste Reduced</h2>
                    <p className="text-4xl mt-4 text-green-600">120 kg</p>
                </div>

                <div className="bg-white shadow-xl rounded-2xl p-8">
                    <h2 className="text-xl font-semibold">CO₂ Saved</h2>
                    <p className="text-4xl mt-4 text-green-600">78 kg</p>
                </div>

            </div>

        </div>
    );
}