import { Suspense } from 'react';
import { AppRouter } from '@/app/router';

function App() {
  return (
    <Suspense fallback={<AppLoading />}>
      <AppRouter />
    </Suspense>
  );
}

function AppLoading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-bg">
      <div className="text-center">
        <div className="animate-spin w-12 h-12 border-4 border-gold border-t-transparent rounded-full mx-auto" />
        <p className="mt-4 text-muted">Cargando Bitácora de Viajero...</p>
      </div>
    </div>
  );
}

export default App;
