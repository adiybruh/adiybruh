import { HealthCheck } from '../components/HealthCheck';

export function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4">Welcome to FullStack</h2>
          <p className="text-gray-600 text-lg">
            A modern monorepo with React and Express
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="text-xl font-bold mb-2">⚡ Fast</h3>
            <p className="text-gray-600">
              Built with Vite for lightning-fast development and builds
            </p>
          </div>
          <div className="p-6 bg-green-50 rounded-lg border border-green-200">
            <h3 className="text-xl font-bold mb-2">🔒 Secure</h3>
            <p className="text-gray-600">
              TypeScript throughout ensures type safety and reliability
            </p>
          </div>
          <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
            <h3 className="text-xl font-bold mb-2">📦 Monorepo</h3>
            <p className="text-gray-600">
              Shared scripts and configuration for seamless development
            </p>
          </div>
        </div>

        <HealthCheck />
      </div>
    </div>
  );
}
