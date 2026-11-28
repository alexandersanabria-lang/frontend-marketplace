export default function Footer() {
  return (
    <footer className="bg-slate-900 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-lg font-bold text-white">ProductStore</p>
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} ProductStore. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}