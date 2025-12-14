export function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-bold mb-6">About This Project</h2>

      <div className="prose max-w-none space-y-6">
        <div className="p-6 bg-gray-50 rounded-lg">
          <h3 className="text-2xl font-bold mb-3">Tech Stack</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-bold mb-2">Frontend</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>React 18</li>
                <li>Vite</li>
                <li>TypeScript</li>
                <li>Tailwind CSS</li>
                <li>React Router</li>
                <li>Zustand</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-2">Backend</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Node.js</li>
                <li>Express</li>
                <li>TypeScript</li>
                <li>Prisma ORM</li>
                <li>SQLite</li>
                <li>Pino Logger</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="p-6 bg-blue-50 rounded-lg">
          <h3 className="text-2xl font-bold mb-3">Features</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Monorepo structure with shared scripts</li>
            <li>Hot module reloading for rapid development</li>
            <li>Type-safe database with Prisma</li>
            <li>Global state management with Zustand</li>
            <li>Responsive design with Tailwind CSS</li>
            <li>Health check API endpoint</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
