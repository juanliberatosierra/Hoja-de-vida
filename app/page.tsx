"use client";
import { useState } from "react";

export default function Home() {
  const habilidades = ["Java", "HTML", "CSS", "JavaScript", "Git", "Trabajo en equipo"];
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % habilidades.length);
  const prev = () => setIndex((index - 1 + habilidades.length) % habilidades.length);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-6 flex justify-center">
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl w-full">

        {/* LADO IZQUIERDO */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-6 flex flex-col items-center text-center border border-gray-200">

          <img
            src="/foto.png"
            alt="Foto"
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-blue-200"
          />

          <h1 className="text-2xl font-bold mt-4 text-gray-800">
            Juan Camilo Liberato Sierra
          </h1>

          <p className="text-blue-600 text-sm font-medium">
            Ingeniería de Sistemas • 7° semestre
          </p>

          {/* PERFIL */}
          <div className="mt-4 w-full">
            <p className="text-gray-700 text-sm leading-relaxed">
              Estudiante de Ingeniería de Sistemas en séptimo semestre, con interés en el desarrollo web
              y la creación de soluciones tecnológicas. Me caracterizo por ser responsable, proactivo y
              con gran disposición para aprender nuevas tecnologías.
            </p>
          </div>

          {/* HABILIDADES */}
          <div className="mt-6 w-full">
            <h2 className="font-semibold mb-3 text-gray-700">Habilidades</h2>

            <div className="flex items-center justify-between bg-blue-100 rounded-xl p-3 shadow-inner">
              <button onClick={prev} className="px-2 text-blue-700 text-lg">◀</button>

              <span className="font-semibold text-blue-800">
                {habilidades[index]}
              </span>

              <button onClick={next} className="px-2 text-blue-700 text-lg">▶</button>
            </div>
          </div>

          {/* CONTACTO */}
          <div className="mt-6 w-full">
            <h2 className="font-semibold mb-3 text-gray-700">Contacto</h2>

            <div className="bg-gray-100 rounded-xl p-4 text-gray-700 text-sm space-y-2 text-left shadow-inner">
              <p>📧 juanliberato@gmail.com</p>
              <p>📱 3150630073</p>
              <p>📍 Ibagué, Tolima</p>
            </div>
          </div>

        </div>

        {/* LADO DERECHO */}
        <div className="md:col-span-2 flex flex-col gap-6">

          {/* DATOS BÁSICOS */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-lg p-6 border border-gray-200 hover:scale-[1.01] transition">
            <h2 className="text-lg font-semibold mb-4 text-blue-700">Datos Básicos</h2>

            <div className="grid md:grid-cols-2 gap-4 text-gray-700 text-sm">
              <div>
                <p><strong>Género:</strong> Masculino</p>
                <p><strong>Fecha de nacimiento:</strong> 01/02/2005</p>
                <p><strong>Lugar:</strong> Ibagué, Tolima</p>
                <p><strong>Nacionalidad:</strong> Colombiano</p>
              </div>

              <div>
                <p><strong>Documento:</strong> 1106632668</p>
                <p><strong>Expedición:</strong> 09/02/2023</p>
                <p><strong>Lugar expedición:</strong> Venadillo</p>
              </div>
            </div>
          </div>

          {/* EDUCACIÓN */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-lg p-6 border border-gray-200 hover:scale-[1.01] transition">
            <h2 className="text-lg font-semibold mb-3 text-blue-700">Educación</h2>

            <div className="mb-3">
              <p className="font-medium">Ingeniería de Sistemas</p>
              <p className="text-gray-500 text-sm">En curso</p>
            </div>

            <div>
              <p className="font-medium">Institución Educativa San Rafael</p>
              <p className="text-gray-500 text-sm">Bachiller académico</p>
            </div>
          </div>

          {/* PROYECTOS */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-lg p-6 border border-gray-200 hover:scale-[1.01] transition">
            <h2 className="text-lg font-semibold mb-3 text-blue-700">Proyectos</h2>

            <ul className="space-y-2 text-gray-700">
              <li>• Sistema de matrices en Java</li>
              <li>• Página web con HTML y CSS</li>
              <li>• Aplicaciones de lógica de programación</li>
            </ul>
          </div>

          {/* REFERENCIAS */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-lg p-6 border border-gray-200 hover:scale-[1.01] transition">
            <h2 className="text-lg font-semibold mb-4 text-blue-700">Referencias</h2>

            <div className="space-y-4 text-gray-700">
              <div>
                <p className="font-medium">Gabriela Sierra Londoño</p>
                <p className="text-sm text-gray-500">Referencia personal</p>
                <p>📞 322 223 8856</p>
              </div>

              <div>
                <p className="font-medium">Sergio Sanchez Liberato</p>
                <p className="text-sm text-gray-500">Referencia personal</p>
                <p>📞 320 824 1251</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}