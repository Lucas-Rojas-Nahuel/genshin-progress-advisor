import type { FC } from 'react';
import { NavigationHeader } from '@/components/ui/NavigationHeader';

const HomeView: FC = () => {
  return (
    <div className="min-h-screen bg-bg">
      <NavigationHeader ar={42} wl={5} />

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <section className="mb-6">
          <h2 className="text-xl font-display text-cream mb-4">Prioridades para ti</h2>
          <p className="text-muted">
            Esta vista mostrará las recomendaciones de priorización basadas en tu progreso.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display text-cream mb-4">Equipo sugerido</h2>
          <p className="text-muted">
            Aquí se mostrará tu equipo principal con los personajes recomendados.
          </p>
        </section>
      </main>
    </div>
  );
};

export default HomeView;
