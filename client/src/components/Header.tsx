export function Header() {
  return (
    <header className="bg-blue-600 text-white shadow">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-3xl font-bold">FullStack App</h1>
          </div>
          <div className="flex space-x-6">
            <a href="/" className="hover:text-blue-100 transition">
              Home
            </a>
            <a href="/about" className="hover:text-blue-100 transition">
              About
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
