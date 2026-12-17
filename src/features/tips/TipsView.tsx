import type { FC } from 'react';
import { NavigationHeader } from '@/components/ui/NavigationHeader';

const TipsView: FC = () => {
  return (
    <div className="min-h-screen bg-bg">
      <NavigationHeader ar={42} wl={5} />

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <section>
          <h2 className="text-xl font-display text-cream mb-4">Consejos para tu progreso</h2>
          <p className="text-muted">
            Esta vista mostrará consejos personalizados basados en tu progreso actual y contendrá
            consejos ocultos según el filtro de spoilers.
          </p>
        </section>
      </main>
    </div>
  );
};

export default TipsView;
