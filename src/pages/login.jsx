export default function Login() {
    return (
        <div className="max-w-md mx-auto px-4 py-16">
            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                <h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">Supervisor Portal</h1>
                <p className="text-sm text-gray-500 text-center mb-6">Access secure collective parameters</p>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Supervisor ID</label>
                        <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 cursor-not-allowed" placeholder="MOPC-XXXX" disabled />
                    </div>
                    <button className="w-full bg-green-600 text-white py-2 rounded-md font-medium opacity-50 cursor-not-allowed">
                        Sign In
                    </button>
                </div>
            </div>
        </div>
    );
}