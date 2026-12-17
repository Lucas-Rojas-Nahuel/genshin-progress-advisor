import type { FC } from 'react';
import { NavigationHeader } from '@/components/ui/NavigationHeader';

const InventoryView: FC = () => {
  return (
    <div className="min-h-screen bg-bg">
      <NavigationHeader ar={42} wl={5} />

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <section className="mb-6">
          <h2 className="text-xl font-display text-cream mb-4">Personajes</h2>
          <p className="text-muted">
            Aquí se mostrará tu inventario de personajes con sus niveles y constelaciones.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-display text-cream mb-4">Armas</h2>
          <p className="text-muted">
            Aquí se mostrará tu inventario de armas con sus niveles y refinamientos.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-display text-cream mb-4">Artefactos</h2>
          <p className="text-muted">
            Aquí se mostrará tu inventario de artefactos con sus sets y estadísticas.
          </p>
        </section>
      </main>
    </div>
  );
};

export default InventoryView;
