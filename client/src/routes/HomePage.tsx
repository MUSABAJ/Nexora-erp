import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";

type Health = { status: string; service: string; time: string };

export default function HomePage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["health"],
    queryFn: () => api<Health>("/health"),
  });

  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-3xl font-bold">Nexora ERP</h1>
      <p className="mt-2 text-gray-600">server is running. </p>
      <div className="mt-6 rounded-lg border p-4">
        <h2 className="font-semibold">API status</h2>
        {isLoading && <p>Checking...</p>}
        {error && <p className="text-red-600">API unreachable: {(error as Error).message}</p>}
        {data && (
          <p className="text-green-700">
            {data.service}: {data.status}
          </p>
        )}
      </div>
    </main>
  );
}
