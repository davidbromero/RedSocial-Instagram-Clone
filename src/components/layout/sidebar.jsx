"use client";

export default function Sidebar() {
  return (
    <div className="hidden md:flex flex-col w-60 h-screen border-r p-4 gap-6">
      <h1 className="text-2xl font-bold">Instagram Clone</h1>
      <nav className="flex flex-col gap-4">
        <button className="text-left hover:font-bold">Inicio</button>
        <button className="text-left hover:font-bold">Buscar</button>
        <button className="text-left hover:font-bold">Explorar</button>
        <button className="text-left hover:font-bold">Perfil</button>
      </nav>
    </div>
  );
}
