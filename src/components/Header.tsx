
export const Header = () => {
    return (
        <header className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <img src="/favicon.png" alt="Renty Logo" className="w-8 h-8" />
                    <a href="/" className="text-xl font-bold text-gray-900">Renty</a>
                </div>
                <nav>
                    <button className="text-sm font-medium text-gray-500 hover:text-gray-900">Log in</button>
                    <button className="ml-4 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700">Sign up</button>
                </nav>
            </div>
        </header>
    );
};
