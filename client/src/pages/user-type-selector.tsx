
import { Button } from "@/components/ui/button";
import { Users, Heart, Shield, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Footer } from "@/components/footer";

export default function UserTypeSelector() {
  const [, setLocation] = useLocation();
  const [selectedMunicipalityId, setSelectedMunicipalityId] = useState<string | null>(null);
  const [hoveredType, setHoveredType] = useState<string | null>(null);

  useEffect(() => {
    const selectedMunicipality = localStorage.getItem("selectedMunicipality");
    if (!selectedMunicipality) {
      setLocation("/");
    } else {
      setSelectedMunicipalityId(selectedMunicipality);
    }
  }, [setLocation]);

  const { data: municipality } = useQuery({
    queryKey: ["/api/municipalities", selectedMunicipalityId],
    queryFn: async () => {
      if (!selectedMunicipalityId) return null;
      const response = await apiRequest("GET", `/api/municipalities/${selectedMunicipalityId}`);
      return response.json();
    },
    enabled: !!selectedMunicipalityId,
  });

  const handleBack = () => {
    localStorage.removeItem("selectedMunicipality");
    setLocation("/");
  };

  const handleSelectUserType = (type: string) => {
    switch (type) {
      case "elderly":
        setLocation("/elderly-login?step=name");
        break;
      case "family":
        setLocation("/family-login");
        break;
      case "professional":
        setLocation("/professional-login");
        break;
    }
  };

  const userTypes = [
    {
      id: "elderly",
      title: "Usuarios",
      description: "Accede a tus recordatorios, chat con asistente y más",
      icon: Users,
      color: "blue",
      bgColor: "bg-blue-500",
      hoverColor: "hover:bg-blue-600",
      ringColor: "ring-blue-400",
    },
    {
      id: "family",
      title: "Apoyo",
      description: "Monitorea y apoya a tu familiar mayor",
      icon: Heart,
      color: "green",
      bgColor: "bg-green-500",
      hoverColor: "hover:bg-green-600",
      ringColor: "ring-green-400",
    },
    {
      id: "professional",
      title: "Administración",
      description: "Gestiona usuarios del programa municipal",
      icon: Shield,
      color: "purple",
      bgColor: "bg-purple-500",
      hoverColor: "hover:purple-600",
      ringColor: "ring-purple-400",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-5xl w-full">
          {/* Header con botón de volver */}
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={handleBack}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft size={20} className="mr-2" /> Volver a Municipios
            </Button>
          </div>

          {/* Título principal */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-foreground mb-3 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
              Bienvenido a {municipality?.name || "..."}
            </h1>
            <p className="text-2xl text-muted-foreground font-light">
              Una comunidad que cuida de las personas
            </p>
          </div>

          {/* Contenedor principal con imagen central */}
          <div className="relative flex flex-col items-center justify-center">
            {/* Imagen central emotiva */}
            <div className="relative mb-12 mt-6">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-blue-100 via-purple-100 to-green-100 flex items-center justify-center shadow-2xl overflow-hidden">
                <img 
                  src="/Aceuchal06.jpg" 
                  alt="Comunidad de Aceuchal"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Efecto de brillo sutil */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-400/20 via-purple-400/20 to-green-400/20 animate-pulse"></div>
            </div>

            {/* Botones circulares flotantes */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 max-w-4xl">
              {userTypes.map((userType) => {
                const Icon = userType.icon;
                const isHovered = hoveredType === userType.id;
                
                return (
                  <div 
                    key={userType.id}
                    className="flex flex-col items-center"
                    onMouseEnter={() => setHoveredType(userType.id)}
                    onMouseLeave={() => setHoveredType(null)}
                  >
                    {/* Botón circular */}
                    <button
                      onClick={() => handleSelectUserType(userType.id)}
                      className={`
                        relative w-40 h-40 md:w-48 md:h-48 rounded-full 
                        ${userType.bgColor} ${userType.hoverColor}
                        text-white shadow-2xl
                        transform transition-all duration-300 ease-out
                        ${isHovered ? 'scale-110 shadow-3xl' : 'scale-100'}
                        hover:scale-110
                        focus:outline-none focus:ring-4 ${userType.ringColor}
                        flex flex-col items-center justify-center
                        cursor-pointer
                      `}
                    >
                      <Icon size={56} className="mb-3" strokeWidth={1.5} />
                      <span className="text-2xl font-bold">{userType.title}</span>
                      
                      {/* Efecto de brillo en hover */}
                      <div className={`
                        absolute inset-0 rounded-full bg-white/20 
                        transition-opacity duration-300
                        ${isHovered ? 'opacity-100' : 'opacity-0'}
                      `}></div>
                    </button>

                    {/* Descripción que aparece en hover */}
                    <div className={`
                      mt-4 text-center max-w-xs px-4 transition-all duration-300
                      ${isHovered ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-2'}
                    `}>
                      <p className="text-sm text-muted-foreground font-medium">
                        {userType.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Texto de ayuda */}
            <div className="mt-16 text-center">
              <p className="text-lg text-muted-foreground">
                Selecciona tu perfil para comenzar
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
