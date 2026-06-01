// src/App.jsx
import Hero from "./components/Hero";

export default function App() {
  return (
    <main className="min-h-screen bg-slate-950 font-sans antialiased selection:bg-emerald-500/30 selection:text-emerald-400">
      {/* Nuestro nuevo Hero Component */}
      <Hero />
      
      {/* Aquí irán las secciones de Planes y Contacto en las próximas sesiones */}
    </main>
  );
}