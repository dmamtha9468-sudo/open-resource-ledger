import { Link } from "react-router-dom";

function DiscoverResources() {
    return (
        <div>

            {/* Navbar */}
            <nav className="bg-gradient-to-r from-blue-600 to-purple-700 text-white shadow-lg">
                <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

                    <h1 className="text-2xl font-bold">
                        🌍 Open Resource Ledger
                    </h1>

                    <div className="flex gap-6">
                        <Link to="/discover">Discover</Link>
                        <Link to="/post">Post</Link>
                        <Link to="/dashboard">Dashboard</Link>
                    </div>

                </div>
            </nav>

            {/* Page Content */}
            <div className="p-8">
                <h2 className="text-3xl font-bold text-purple-700 mb-4">
                    Discover Resources
                </h2>

                <p className="text-gray-600">
                    Browse all shared resources here.
                </p>
            </div>

        </div>
    );
}

export default DiscoverResources;