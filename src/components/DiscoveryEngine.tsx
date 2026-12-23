import { useState, useEffect } from 'react';

export default function DiscoveryEngine() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPath = async (certId: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/discovery?id=${certId}`);
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error('Error fetching discovery data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Learning Path Discovery</h2>
      <button
        onClick={() => fetchPath('english-cert-a1')}
        className="bg-blue-500 text-white p-2 rounded"
      >
        Discover English Path
      </button>

      {loading && <p>Loading...</p>}
      {data && (
        <div className="mt-4">
          <pre className="bg-gray-100 p-2">{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
