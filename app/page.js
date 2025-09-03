"use client";
import { useState } from "react";

export default function Page() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("https://formspree.io/f/xzzaevrd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          source: "landing-nutri-aigent",
          createdAt: new Date().toISOString(),
        }),
      });

      // Opcional: inspeccionar respuesta
      // const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMsg("No pudimos registrar tu correo. Revisa el endpoint de Formspree.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg("Error de conexión. Intenta de nuevo.");
    }
  };

  // Pantalla de GRACIAS (sin salir de tu web)
  if (status === "success") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl font-bold text-green-600 mb-4">🎉 ¡Gracias por unirte! 🎉</h1>
        <p className="text-lg text-gray-700 max-w-md">
          Ya estás en la lista de espera de <b>Nutri AIgent</b>. Te enviaremos un correo cuando
          lancemos la página 🚀.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col">
      {/* Hero */}
      <header className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-24">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
          Nutri <span className="text-green-600">AIgent</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto mb-8">
          Planes de alimentación personalizados creados por agentes de IA especializados.
          Más que un chatbot: seguimiento, progreso y motivación en un solo lugar 🚀.
        </p>
      </header>

      {/* Registro */}
      <section
        id="registro"
        className="bg-white shadow-lg rounded-2xl max-w-md w-full mx-auto mb-16 p-8 text-center"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Únete a la lista de espera</h2>
        <p className="text-gray-600 mb-6">
          Sé de los primeros en probar Nutri AIgent y recibe beneficios exclusivos.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <input
            type="email"
            name="email"
            placeholder="Tu correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="p-3 rounded-xl border border-gray-300 text-gray-800 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <button
            type="submit"
            disabled={status === "loading"}
            className={`bg-green-500 text-white py-3 rounded-xl font-semibold transition cursor-pointer hover:bg-green-600 ${
              status === "loading" ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {status === "loading" ? "Enviando..." : "Quiero unirme"}
          </button>

          {status === "error" && (
            <p className="text-sm text-red-600">{errorMsg}</p>
          )}
        </form>
      </section>

      {/* Diferenciación */}
      <section className="max-w-4xl mx-auto text-center px-6 mb-16">
        <h3 className="text-2xl font-bold text-gray-900 mb-8">
          ¿Por qué no es lo mismo que pedirle una dieta a ChatGPT?
        </h3>
        <div className="grid gap-6 sm:grid-cols-2 text-left">
          <div className="bg-gray-50 p-6 rounded-xl shadow text-gray-900">
            ✅ Planes estructurados día a día, no respuestas genéricas.
          </div>
          <div className="bg-gray-50 p-6 rounded-xl shadow text-gray-900">
            ✅ PDF bonito e interactivo con recetas y lista de compras.
          </div>
          <div className="bg-gray-50 p-6 rounded-xl shadow text-gray-900">
            ✅ Seguimiento real: checklist, gráficas y reportes semanales.
          </div>
          <div className="bg-gray-50 p-6 rounded-xl shadow text-gray-900">
            ✅ Motivación: logros, retos y comunidad.
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 text-sm border-t">
        © {new Date().getFullYear()} Nutri AIgent. Todos los derechos reservados.
      </footer>
    </div>
  );
}
