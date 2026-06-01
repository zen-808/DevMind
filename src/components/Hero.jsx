// src/components/Hero.jsx
export default function Hero() {
  return (
    <section className="bg-slate-900 text-white min-h-[60vh] flex flex-col justify-center items-center text-center px-4 py-16">
      {/* Etiqueta de categoría llamativa */}
      <span className="text-emerald-400 text-sm font-bold tracking-widest uppercase mb-3">
        Mentalidad & Rendimiento
      </span>
      
      {/* Título Principal */}
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
        Optimiza tu cuerpo. <br />
        <span className="text-emerald-400">Domina tu mente.</span>
      </h1>
      
      {/* Subtítulo */}
      <p className="mt-6 text-lg text-slate-300 max-w-xl">
        Entrenamiento de alto rendimiento diseñado para desarrolladores y profesionales digitales. Rompe el sedentarismo sin perder productividad.
      </p>
      
      {/* Botón de Acción (CTA) */}
      <button className="mt-8 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer">
        Comienza tu optimización
      </button>
    </section>
  );
}