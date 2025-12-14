export function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} FullStack Monorepo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
