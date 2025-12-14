import { useEffect } from 'react';
import { useAppStore } from '../store/appStore';

export function HealthCheck() {
  const healthStatus = useAppStore((state) => state.healthStatus);
  const loading = useAppStore((state) => state.loading);
  const error = useAppStore((state) => state.error);
  const fetchHealth = useAppStore((state) => state.fetchHealth);

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, 10000);
    return () => clearInterval(interval);
  }, [fetchHealth]);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">API Health Status</h2>

      {loading && <p className="text-blue-600">Checking health...</p>}

      {error && (
        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          Error: {error}
        </div>
      )}

      {healthStatus && !error && (
        <div className="space-y-2">
          <p className="text-green-600 font-semibold">✓ API is healthy</p>
          <p className="text-sm text-gray-600">
            Status: <span className="font-mono">{healthStatus.status}</span>
          </p>
          <p className="text-sm text-gray-600">
            Current: {new Date(healthStatus.timestamp).toLocaleTimeString()}
          </p>
          {healthStatus.lastCheck && (
            <p className="text-sm text-gray-600">
              Last check: {new Date(healthStatus.lastCheck).toLocaleTimeString()}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
