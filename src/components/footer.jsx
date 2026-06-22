export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-400 py-8 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                <p className="text-sm font-semibold text-amber-500 uppercase tracking-wider">
                    ⚠️ Disclaimer: All AI responses must be verified with a licensed agricultural extension officer before application.
                </p>
                <div className="flex justify-center space-x-6 text-sm">
                    <a href="#" className="hover:text-white transition">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition">Terms of Service</a>
                    <a href="#" className="hover:text-white transition">Contact Support</a>
                </div>
                <p className="text-xs">
                    &copy; {new Date().getFullYear()} Mandakini Organic Produce Collective. All rights reserved.
                </p>
            </div>
        </footer>
    );
}