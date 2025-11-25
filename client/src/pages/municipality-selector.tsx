import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Footer } from "@/components/footer";

export default function MunicipalitySelector() {
  const [, setLocation] = useLocation();

  const { data: municipalities } = useQuery({
    queryKey: ["/api/municipalities"],
    queryFn: async () => {
      const response = await apiRequest("GET", "/api/municipalities");
      return response.json();
    },
  });

  const handleSelectMunicipality = (municipalityId: string) => {
    localStorage.setItem("selectedMunicipality", municipalityId);
    setLocation("/select-user-type");
  };

  const handlePageClick = () => {
    if (municipalities && municipalities.length > 0) {
      handleSelectMunicipality(municipalities[0].id);
    }
  };

  return (
    <div 
      className="min-h-screen flex flex-col md:flex-row cursor-pointer"
      onClick={handlePageClick}
    >
      {/* Lado Izquierdo: Imagen Fija */}
      <div className="md:w-1/2 h-64 md:h-screen md:fixed md:left-0 md:top-0 overflow-hidden">
        <div className="relative w-full h-full">
          <img 
            src="/Aceuchal06.jpg" 
            alt="Aceuchal"
            className="w-full h-full object-cover"
          />
          {/* Overlay sutil para mejorar legibilidad si hay texto sobre la imagen */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
        </div>
      </div>

      {/* Lado Derecho: Contenido Scrolleable */}
      <div className="md:w-1/2 md:ml-[50%] bg-white">
        <div className="min-h-screen flex flex-col">
          {/* Contenido Principal */}
          <div className="flex-1 px-6 py-12 md:px-12 md:py-16">
            {/* Logo y Header */}
            <div className="mb-12">
              <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 text-white rounded-full text-sm font-semibold">
                Ayuntamiento de Aceuchal
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
                Connecta Directa
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 mb-6"></div>
              <p className="text-xl md:text-2xl text-gray-600 font-light">
                Sistema de Atención a Personas Mayores de Aceuchal
              </p>
            </div>

            {/* Descripción Principal */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Programa Municipal de Atención a Mayores de Aceuchal
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Plataforma digital del municipio de Aceuchal diseñada para mejorar la calidad de vida de nuestros
                mayores a través de recordatorios, asistencia virtual y conexión con
                familiares y profesionales.
              </p>
            </div>

            {/* Features Integradas */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                ¿A quién servimos?
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                  <div className="text-4xl flex-shrink-0">👴</div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Usuarios Mayores</h4>
                    <p className="text-sm text-gray-600">
                      Recordatorios personalizados y asistente virtual con inteligencia artificial
                      para acompañamiento diario.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
                  <div className="text-4xl flex-shrink-0">❤️</div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Familiares</h4>
                    <p className="text-sm text-gray-600">
                      Monitoreo y comunicación constante para mantener el vínculo familiar
                      y garantizar el bienestar de tus seres queridos.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-purple-50 rounded-lg">
                  <div className="text-4xl flex-shrink-0">🏥</div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Profesionales</h4>
                    <p className="text-sm text-gray-600">
                      Gestión integral y seguimiento profesional del programa municipal
                      de atención a mayores.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Logos de Patrocinadores Integrados */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Proyecto financiado por
              </h3>
              <div className="bg-gray-50 rounded-lg p-6">
                <img 
                  src="/footer-logos.png" 
                  alt="Logos de patrocinadores"
                  className="w-full h-auto"
                />
                <p className="text-sm text-gray-500 mt-4 text-center">
                  TRIRURALTECH - Ecosistemas Emprendedores para un Territorio Rural e Inteligente
                </p>
              </div>
            </div>

            {/* Mensaje para continuar */}
            <div className="mb-8 text-center">
              <p className="text-lg text-gray-600 mb-4">
                Haz clic en cualquier lugar para continuar
              </p>
              <div className="inline-block animate-bounce text-4xl">
                ↓
              </div>
            </div>
          </div>

          {/* Footer integrado al final del scroll */}
          <Footer />
        </div>
      </div>
    </div>
  );
}