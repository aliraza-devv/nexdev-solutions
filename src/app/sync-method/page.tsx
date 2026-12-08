import { pageMetadata } from '@/lib/page-meta';
import Navbar from '../_components/Navbar';
import SyncMethod from '../_components/SyncMethod';
import FinalCTA from '../_components/FinalCTA';

export const metadata = pageMetadata('/sync-method');

export default function SyncMethodPage() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <div className="pt-20">
        <SyncMethod headingAs='h1' />
      </div>
      <FinalCTA />
    </main>
  );
}
