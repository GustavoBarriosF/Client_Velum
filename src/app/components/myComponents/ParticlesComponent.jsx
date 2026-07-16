"use client";

import { useEffect, useRef, useState } from "react";

const ParticlesComponent = ({ children, className = "", style = {} }) => {
  const particlesRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);
  const containerIdRef = useRef(`particles-${Date.now()}`);

  useEffect(() => {
    // Solo ejecutar en el cliente
    if (typeof window === "undefined") return;

    let isMounted = true;
    let scriptElement = null;

    const loadParticles = () => {
      console.log("🚀 Iniciando carga de particles.js desde CDN...");

      // Verificar si ya está cargado
      if (window.particlesJS) {
        console.log("✅ particles.js ya estaba cargado");
        initializeParticles();
        return;
      }

      // Crear script tag para cargar desde CDN
      scriptElement = document.createElement("script");
      scriptElement.src =
        "https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js";
      scriptElement.async = true;

      scriptElement.onload = () => {
        console.log("✅ particles.js cargado exitosamente desde CDN");
        if (isMounted) {
          initializeParticles();
        }
      };

      scriptElement.onerror = (error) => {
        console.error("❌ Error cargando particles.js desde CDN:", error);
        if (isMounted) {
          setError("No se pudo cargar particles.js");
        }
      };

      // Agregar al head
      document.head.appendChild(scriptElement);
    };

    const initializeParticles = () => {
      if (!isMounted) return;

      // Verificar que particlesJS esté disponible
      if (typeof window !== "undefined" && window.particlesJS) {
        console.log("🎨 Inicializando partículas...");

        try {
          window.particlesJS(containerIdRef.current, {
            particles: {
              number: {
                value: 160,
                density: {
                  enable: true,
                  value_area: 800,
                },
              },
              color: {
                value: ["#e2bc57", "#f4c84b", "#f5d279"],
              },
              opacity: {
                value: 0.5,
                random: true,
                anim: {
                  enable: true,
                  speed: 0.5,
                  opacity_min: 0.2,
                  sync: false,
                },
              },
              size: {
                value: 2.5,
                random: true,
              },
              line_linked: {
                enable: false,
              },
              move: {
                enable: true,
                speed: 0.4,
                direction: "none",
                out_mode: "out",
              },
            },
            interactivity: {
              events: {
                onhover: { enable: false },
                onclick: { enable: false },
              },
            },
            retina_detect: true,
          });

          console.log("🎉 Partículas inicializadas correctamente");
          setIsLoaded(true);
          setError(null);
        } catch (initError) {
          console.error("❌ Error inicializando partículas:", initError);
          setError("Error inicializando las partículas");
        }
      } else {
        console.error("❌ window.particlesJS no está disponible");
        setError("particlesJS no está disponible");
      }
    };

    // Iniciar carga con un pequeño delay para asegurar que el DOM esté listo
    const timer = setTimeout(() => {
      loadParticles();
    }, 100);

    // Cleanup
    return () => {
      isMounted = false;
      clearTimeout(timer);

      // Limpiar script si existe
      if (scriptElement && scriptElement.parentNode) {
        scriptElement.parentNode.removeChild(scriptElement);
      }

      // Limpiar partículas
      if (typeof window !== "undefined" && window.pJSDom) {
        try {
          window.pJSDom.forEach((instance) => {
            if (instance?.pJS?.fn?.vendors?.destroypJS) {
              instance.pJS.fn.vendors.destroypJS();
            }
          });
          window.pJSDom = [];
        } catch (cleanupError) {
          console.warn("Error durante cleanup:", cleanupError);
        }
      }
    };
  }, []);

  return (
    <div
      className={`relative ${className}`}
      style={{
        minHeight: "100vh",
        backgroundColor: "#0a0a0a", // Fondo oscuro para ver mejor las partículas doradas
        ...style,
      }}
    >
      {/* Canvas de partículas como fondo */}
      <div
        id={containerIdRef.current}
        ref={particlesRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      />

      {/* Indicadores de estado */}
      {!isLoaded && !error && (
        <div
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            color: "#e2bc57",
            fontSize: "12px",
            zIndex: 2,
            backgroundColor: "rgba(0,0,0,0.7)",
            padding: "8px 12px",
            borderRadius: "4px",
          }}
        >
          🔄 Cargando partículas...
        </div>
      )}

      {error && (
        <div
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            color: "#ff6b6b",
            fontSize: "12px",
            zIndex: 2,
            backgroundColor: "rgba(0,0,0,0.7)",
            padding: "8px 12px",
            borderRadius: "4px",
          }}
        >
          ❌ {error}
        </div>
      )}

      {isLoaded && (
        <div
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            color: "#4ade80",
            fontSize: "12px",
            zIndex: 2,
            backgroundColor: "rgba(0,0,0,0.7)",
            padding: "8px 12px",
            borderRadius: "4px",
          }}
        />
      )}

      {/* Contenido que se pasa como children */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default ParticlesComponent;
