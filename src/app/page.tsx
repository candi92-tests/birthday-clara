"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  text: string;
  type:
    | "command"
    | "normal"
    | "success"
    | "sql"
    | "warning"
    | "critical";
};

const messages: Message[] = [
  // ==========================================================
  // INICIO
  // ==========================================================

  {
    text: "$ iniciar --servicio-de-cumpleaños",
    type: "command",
  },
  {
    text: "Iniciando el sistema de implementación de cumpleaños...",
    type: "normal",
  },
  {
    text: "Comprobando servicios del sistema...",
    type: "normal",
  },
  {
    text: "Servicio de cumpleaños encontrado ✓",
    type: "success",
  },
  {
    text: "Cargando configuración...",
    type: "normal",
  },
  {
    text: "Configuración cargada correctamente ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // CONEXIÓN
  // ==========================================================

  {
    text: "$ conectar --database production_db",
    type: "command",
  },
  {
    text: "Localizando servidor de producción...",
    type: "normal",
  },
  {
    text: "Servidor encontrado ✓",
    type: "success",
  },
  {
    text: "Estableciendo conexión segura...",
    type: "normal",
  },
  {
    text: "Autenticando usuario del sistema...",
    type: "normal",
  },
  {
    text: "Credenciales verificadas ✓",
    type: "success",
  },
  {
    text: "Conexión establecida correctamente ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // CONSULTA
  // ==========================================================

  {
    text: "> SELECT nombre, estado_de_cumpleaños",
    type: "sql",
  },
  {
    text: "  FROM usuarios",
    type: "sql",
  },
  {
    text: "  WHERE nombre = 'Clara';",
    type: "sql",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "Ejecutando consulta...",
    type: "normal",
  },
  {
    text: "Buscando registros coincidentes...",
    type: "normal",
  },
  {
    text: "Analizando resultados...",
    type: "normal",
  },
  {
    text: "1 registro encontrado ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "ID DE USUARIO: CLARA",
    type: "normal",
  },
  {
    text: "ESTADO: ACTIVO",
    type: "success",
  },
  {
    text: "ESTADO DE CUMPLEAÑOS: VERDADERO 🎂",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // HISTORIAL / RECUERDOS
  // ==========================================================

  {
    text: "[INFO] Analizando historial del usuario...",
    type: "normal",
  },
  {
    text: "[INFO] Recuperando recuerdos almacenados...",
    type: "normal",
  },
  {
    text: "[INFO] Analizando conversaciones...",
    type: "normal",
  },
  {
    text: "[INFO] Indexando momentos compartidos...",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Registros relevantes encontrados:",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },

  {
    text: "[OK] NAZARÉ_12/2024 ✓",
    type: "success",
  },
  {
    text: "[OK] FIESTAS_COMPARTIDAS ✓",
    type: "success",
  },
  {
    text: "[OK] PISCINAS ✓",
    type: "success",
  },
  {
    text: "[OK] MERIENDAS ✓",
    type: "success",
  },
  {
    text: "[OK] CENAS ✓",
    type: "success",
  },
  {
    text: "[OK] CARNAVAL_2026: CRUELA ✓",
    type: "success",
  },
  {
    text: "[OK] FERIA_DE_SAN_JUAN ✓",
    type: "success",
  },
  {
    text: "[OK] COQUETA ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // CONVERSACIONES
  // ==========================================================

  {
    text: "[INFO] Analizando volumen de conversaciones...",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[WARN] Demasiada información encontrada.",
    type: "warning",
  },
  {
    text: "[WARN] Algunas conversaciones contienen información",
    type: "warning",
  },
  {
    text: "       potencialmente comprometida.",
    type: "warning",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Clasificación: CONFIDENCIAL",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Eliminando pruebas innecesarias...",
    type: "normal",
  },
  {
    text: "[OK] Evidencias eliminadas ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Continuando con información estrictamente necesaria...",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // CUMPLEAÑOS 2025
  // ==========================================================

  {
    text: "[INFO] Consultando archivo de cumpleaños anterior...",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[OK] ACTUALIZAR cumpleaños_2025 localizado ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Método de celebración anterior: SQL",
    type: "sql",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Detectada recurrencia del usuario.",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[ADVERTENCIA] El sistema considera necesario",
    type: "warning",
  },
  {
    text: "Actualizar el método este año.",
    type: "warning",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[OK] Método de celebración actualizado ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // CAMINO DE SANTIAGO
  // ==========================================================

  {
    text: "[INFO] Detectando próximos eventos...",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Nuevo proyecto encontrado:",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "CAMINO_DE_SANTIAGO",
    type: "sql",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Estado: ILUSIONADA",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Preparando recursos...",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[OK] Mochila: PENDIENTE",
    type: "success",
  },
  {
    text: "[OK] Motivación: ████████████████████ 100%",
    type: "success",
  },
  {
    text: "[OK] Ganas de aventura: ████████████████████ 100%",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Pronóstico del sistema:",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "       Muchas etapas.",
    type: "normal",
  },
  {
    text: "       Muchos kilómetros.",
    type: "normal",
  },
  {
    text: "       Muchas historias.",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[OK] AVENTURA_CARGADA ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // GASTROBAR 47
  // ==========================================================

  {
    text: "[INFO] Consultando próximos eventos...",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[OK] Evento encontrado ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "FECHA: SÁBADO",
    type: "normal",
  },
  {
    text: "EVENTO: CUMPLEAÑOS_CLARA",
    type: "normal",
  },
  {
    text: "UBICACIÓN: GASTROBAR_47",
    type: "sql",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Nivel de celebración: ALTO",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[OK] CENA_CONFIRMADA ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // PERFIL
  // ==========================================================

  {
    text: "[INFO] Generando perfil del usuario...",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Analizando cronología...",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[OK] Historial consistente ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Detectados:",
    type: "normal",
  },
  {
    text: "       viajes memorables",
    type: "normal",
  },
  {
    text: "      múltiples celebraciones",
    type: "normal",
  },
  {
    text: "      innumerables comidas",
    type: "normal",
  },
  {
    text: "      demasiadas conversaciones",
    type: "normal",
  },
  {
    text: "       cumpleaños anterior",
    type: "normal",
  },
  {
    text: "       nueva aventura pendiente",
    type: "normal",
  },
  {
    text: "       cena programada",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // FUERZA
  // ==========================================================

  {
    text: "[INFO] Analizando actividad física...",
    type: "normal",
  },
  {
    text: "[INFO] GIMNASIO detectado.",
    type: "normal",
  },
  {
    text: "[INFO] Frecuencia: ALTA",
    type: "normal",
  },
  {
    text: "[INFO] Estado: ESTA FUELTE",
    type: "success",
  },
  {
    text: "[INFO] Nivel de fuerza: ████████████████████ 100%",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // AVENTURA
  // ==========================================================

  {
    text: "[INFO] Analizando espíritu aventurero...",
    type: "normal",
  },
  {
    text: "[INFO] CAMINO_DE_SANTIAGO detectado.",
    type: "normal",
  },
  {
    text: "[INFO] Nivel de aventura: ████████████████████ 100%",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // ATRACTIVO
  // ==========================================================

  {
    text: "[INFO] Comparando parámetros de atractivo...",
    type: "normal",
  },
  {
    text: "[INFO] Atractivo: ████████████████████ 100%",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Contraste con registros externos...",
    type: "normal",
  },
  {
    text: "[OK] PUBLICACION_IG_COQUETA: CONFIRMA RESULTADO ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // EDAD
  // ==========================================================

  {
    text: "[INFO] Comparando parámetros de edad...",
    type: "normal",
  },
  {
    text: "[INFO] Edad: +40",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // ALGORITMO
  // ==========================================================

  {
    text: "[INFO] Ejecutando algoritmo de clasificación...",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Procesando...",
    type: "normal",
  },
  {
    text: "[INFO] Procesando...",
    type: "normal",
  },
  {
    text: "[INFO] Procesando...",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[CRITICAL] RESULTADO INESPERADO",
    type: "critical",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[CRITICAL] SUGAR_MOMMY DETECTADA",
    type: "critical",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[INFO] Contexto: BROMA INTERNA.",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[OK] Clasificación validada ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // CONCLUSIÓN
  // ==========================================================

  {
    text: "[INFO] Conclusión:",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "      Clara sigue acumulando experiencias.",
    type: "normal",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "[OK] PERFIL DE USUARIO: ACTIVO ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // PREPARACIÓN FINAL
  // ==========================================================

  {
    text: "[INFO] Preparando paquete de cumpleaños...",
    type: "normal",
  },
  {
    text: "[INFO] Generando felicidad...",
    type: "normal",
  },
  {
    text: "[INFO] Añadiendo dosis de risas...",
    type: "normal",
  },
  {
    text: "[INFO] Añadiendo momentos increíbles...",
    type: "normal",
  },
  {
    text: "[INFO] Verificando que todo esté listo...",
    type: "normal",
  },
  {
    text: "[OK] Todo preparado ✓",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },

  // ==========================================================
  // DEPLOYMENT
  // ==========================================================

  {
    text: "BIRTHDAY_DEPLOYMENT [████████████████] 100%",
    type: "success",
  },
  {
    text: "",
    type: "normal",
  },
  {
    text: "✓ DESPLIEGUE COMPLETADO CORRECTAMENTE",
    type: "success",
  },
];

export default function Home() {
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [finished, setFinished] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  // ==========================================================
  // AUTO SCROLL
  // ==========================================================

  useEffect(() => {
    const timer = setTimeout(() => {
      bottomRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }, 50);

    return () => clearTimeout(timer);
  }, [visibleMessages, finished]);

  // ==========================================================
  // EJECUCIÓN DE LOGS
  // ==========================================================

  useEffect(() => {
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;

    const showNext = () => {
      if (index >= messages.length) {
        timer = setTimeout(() => {
          setFinished(true);
        }, 700);

        return;
      }

      const message = messages[index];

      setVisibleMessages((current) => [
        ...current,
        message,
      ]);

      index++;

      // Velocidad optimizada para móvil
      let delay = 500;

      if (message.text === "") {
        delay = 250;
      }

      if (message.type === "command") {
        delay = 650;
      }

      if (message.type === "sql") {
        delay = 600;
      }

      if (message.type === "success") {
        delay = 650;
      }

      if (message.type === "warning") {
        delay = 750;
      }

      if (message.type === "critical") {
        delay = 1100;
      }

      timer = setTimeout(showNext, delay);
    };

    timer = setTimeout(showNext, 600);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-black text-green-400 flex items-center justify-center p-3">

      <div className="w-full max-w-md">

        {/* TERMINAL */}

        <div className="overflow-hidden rounded-xl border border-green-900 bg-[#030603] shadow-[0_0_40px_rgba(34,197,94,0.15)]">

          {/* HEADER */}

          <div className="h-9 bg-[#0c110c] border-b border-green-950 flex items-center px-3">

            <div className="flex gap-1.5">

              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500" />

            </div>

            <div className="flex-1 text-center text-[10px] text-green-900 font-mono">
              birthday-server
            </div>

          </div>

          {/* CONTENIDO */}

          <div
            className="
              p-4
              font-mono
              text-[11px]
              sm:text-[12px]
              leading-5
              h-[70vh]
              overflow-y-auto
              scrollbar-hide
            "
          >

            {/* CABECERA */}

            <div className="text-green-800 mb-5">

              Sistema de implementación de cumpleaños
              <br />

              v2026.08

            </div>

            {/* LOGS */}

            {visibleMessages.map((message, index) => {

              let textColor = "text-green-400";

              if (message.type === "command") {
                textColor = "text-white";
              }

              if (message.type === "sql") {
                textColor = "text-cyan-400";
              }

              if (message.type === "warning") {
                textColor = "text-yellow-400";
              }

              if (message.type === "critical") {
                textColor = "text-red-400";
              }

              if (message.type === "success") {
                textColor = "text-green-400";
              }

              return (
                <div
                  key={index}
                  className={`${textColor} min-h-[20px]`}
                >
                  {message.text || "\u00A0"}
                </div>
              );
            })}

            {/* CURSOR */}

            {!finished && (
              <span className="inline-block w-1.5 h-4 bg-green-400 animate-pulse ml-1" />
            )}

            {/* ==================================================
                FINAL
            ================================================== */}

            {finished && (
              <div className="mt-8 text-center font-mono pb-10">

                <div className="text-green-900 mb-5">
                  ────────────────────────────
                </div>

                <div className="text-green-400 text-sm font-bold">
                  🎂 BIRTHDAY DEPLOYMENT COMPLETE 🎂
                </div>

                <div className="mt-5 text-cyan-400 text-xs">

                  &gt; SET happiness = ∞
                  <br />

                  &nbsp;&nbsp;WHERE user = 'Clara';

                </div>

                <div className="text-green-300 text-2xl font-bold mt-2">
                  RESULT: ∞
                </div>

                <div className="mt-5 text-green-400 text-xs">
                  [STATUS] SUGAR_MOMMY: TRUE ✓
                </div>

                <div className="text-green-400 text-xs">
                  [STATUS] HAPPY_BIRTHDAY: TRUE ✓
                </div>

                <div className="text-green-900 my-5">
                  ────────────────────────────
                </div>

                <div className="text-white text-lg font-bold">
                  🎉 FELIZ CUMPLEAÑOS, CLARA 🎉
                </div>

                <div className="text-green-500 text-xs mt-5 leading-6">

                  Sistema actualizado correctamente.
                  <br />

                  Nueva versión instalada:
                  <br />

                  <span className="text-white">
                    CLARA_v2026
                  </span>

                </div>

                <div className="text-yellow-400 text-xs font-bold mt-4">

                  SUGAR_MOMMY_STATUS:
                  <br />

                  INDEFINIDAMENTE OPERATIVA ♾️

                </div>

                <div className="text-green-900 mt-5">
                  ────────────────────────────
                </div>

                <div className="text-green-950 text-[9px] mt-4">
                  root@birthday-server:~$ _
                </div>

              </div>
            )}

            {/* PUNTO DE SCROLL */}

            <div
              ref={bottomRef}
              className="h-1"
            />

          </div>

        </div>

        {/* PROMPT EXTERIOR */}

        <div className="text-center text-[9px] text-green-950 font-mono mt-3">
          root@birthday-server:~$
        </div>

      </div>

    </main>
  );
}