import type { FC } from 'react';
import { NavigationHeader } from '@/components/ui/NavigationHeader';

const ProfileView: FC = () => {
  return (
    <div className="min-h-screen bg-bg">
      <NavigationHeader ar={42} wl={5} />

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <section className="bg-surface rounded-lg border border-line p-4">
          <h2 className="text-xl font-display text-cream mb-4">Datos de progreso</h2>
          <p className="text-muted">
            Esta vista permitirá configurar AR, WL, región y el filtro anti-spoilers.
          </p>
        </section>
      </main>
    </div>
  );
};

export default ProfileView;
