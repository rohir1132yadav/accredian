export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-slate-600 sm:px-8 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Accredian Enterprise Clone Project</p>
        <div className="flex gap-4">
          <a href="#home" className="transition hover:text-blue-600">
            Home
          </a>
          <a href="#services" className="transition hover:text-blue-600">
            Services
          </a>
          <a href="#contact" className="transition hover:text-blue-600">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
