import DiscoveryEngine from '../components/DiscoveryEngine';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">International Learning Platform</h1>
      <DiscoveryEngine />
    </main>
  );
}
