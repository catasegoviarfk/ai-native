import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, Users, Zap, GitBranch, MessageSquare, Search, FileText, Code, TestTube, Settings, TrendingUp, RefreshCw } from 'lucide-react';

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Dónde Genera Valor Cada Rol
    {
      title: "Nuevo Mapa de Valor por Rol",
      type: "roles",
      content: {
        pm: {
          territory: "Problem Space, Business Viability, Technical Feasibility, Agent-First Architecture",
          tools: "Claude Projects, Cursor, Claude Code, Analytics AI",
          output: "Prototipos funcionales, PRDs con data, Dashboards, System Design para agentes",
          validates: "¿Funciona? ¿Es viable?",
          approach: "Agent First, System Design para arquitectura AI clara, Identifica procesos y cuellos de botella"
        },
        designer: {
          territory: "Solution Space, Human Desirability, Interaction Choreography",
          tools: "Cursor, Figma AI, Circleback, Claude Projects",
          output: "Código production-ready UX, Design Systems, Research insights, Producto que se integra a la experiencia y se entiende fácilmente",
          validates: "¿Resuelve el valor real del usuario? ¿Es intuitivo? ¿Se acopla a la experiencia?"
        }
      }
    },

    // Slide 2: Overview del Proceso
    {
      title: "El Proceso de 7 Fases",
      type: "overview",
      phases: [
        { num: "1", name: "Research & Problem Discovery", time: "1 día", oldTime: "1 semana" },
        { num: "2", name: "Problem Prioritization", time: "2 días", oldTime: "1 semana" },
        { num: "3", name: "Validation & Prototyping", time: "1 semana", oldTime: "3 semanas" },
        { num: "4", name: "Enhanced Prototype", time: "2 días", oldTime: "1 semana" },
        { num: "5", name: "Integration & Edge Cases", time: "3 días", oldTime: "2 semanas" },
        { num: "6", name: "Design System & Code Handoff", time: "Continuo + Async", oldTime: "Continuo + 2-3 días" },
        { num: "7", name: "Metrics & Iteration", time: "Continuo", oldTime: "Continuo" }
      ]
    },

    // FASE 1: Research
    {
      title: "Fase 1: Research & Problem Discovery",
      type: "phase",
      icon: <Search className="w-12 h-12 text-blue-600" />,
      oldMethod: {
        title: "Método Antiguo",
        items: [
          "Entrevistas 1:1 programadas manualmente",
          "Transcripciones manuales y notas dispersas",
          "Síntesis subjetiva en retrospectivas",
          "Semanas para consolidar insights"
        ]
      },
      newMethod: {
        title: "Método AI-Native",
        workflow: [
          "Durante entrevista: Circleback graba y transcribe automáticamente",
          "Post-entrevista (mismo día): Copy transcript a Claude Team Project",
          "Claude analiza con contexto (Project Knowledge tiene histórico)",
          "Genera: Pain points, JTBD, Unmet needs, Sentiment",
          "Después de 5-10 entrevistas: Claude sintetiza cross-interview usando RAG"
        ],
        tools: "Circleback + Claude Team Project + Miro",
        time: "1 día vs 1 semana"
      },
      roles: {
        pm: "Define research questions, revisa síntesis",
        designer: "Conduce entrevistas, añade contexto emocional que IA no captura",
        engineer: "No participa"
      }
    },

    // FASE 2: Prioritization
    {
      title: "Fase 2: Problem Prioritization",
      type: "phase",
      icon: <Layers className="w-12 h-12 text-blue-600" />,
      oldMethod: {
        title: "Método Antiguo",
        items: [
          "Preparación manual de datos dispersos",
          "Reunión semanal sin contexto consolidado",
          "Argumentos basados en opinión vs datos",
          "Decisiones sin rationale documentado"
        ]
      },
      newMethod: {
        title: "Método AI-Native",
        workflow: [
          "Claude Team Project 'Product Strategy' con contexto: OKRs, roadmap, research insights, competitive landscape",
          "Pre-meeting: PM prompt a Claude 'Analiza estas oportunidades [lista de Jira]'",
          "Claude genera brief por oportunidad: Evidence de research, User impact, Strategic fit, Riesgos",
          "Reunión semanal: Equipo prioriza en Jira con contexto completo",
          "Post-meeting: Claude documenta rationale de decisiones para referencia futura",
          "Decisions quedan en Project como knowledge para próximas priorizaciones"
        ],
        tools: "Claude Team Project + Jira + Reunión semanal",
        time: "Reunión más efectiva con mejor contexto"
      },
      roles: {
        pm: "Prepara análisis con Claude pre-meeting, facilita priorización en Jira, identifica procesos y cuellos de botella",
        designer: "Aporta estimación de complejidad UX y impacto en adopción con datos de research",
        engineer: "Valida feasibility técnica y esfuerzo"
      }
    },

    // FASE 3: Validation
    {
      title: "Fase 3: Validation & Rapid Prototyping",
      type: "phase",
      icon: <Zap className="w-12 h-12 text-blue-600" />,
      oldMethod: {
        title: "Método Antiguo",
        items: [
          "Entrevistas de validación con 10-15 usuarios",
          "Prototipos estáticos en Figma/Maze",
          "Semanas de back-and-forth"
        ]
      },
      newMethod: {
        title: "Método AI-Native",
        workflow: [
          "SEMANA 1 (AI PM): Cursor + Claude Code + Design System repo → prototipo funcional on-brand en 1 día",
          "Deploy a Vercel, compartir con 5-10 usuarios para validación profunda",
          "Validation calls con Circleback grabando",
          "SEMANA 2 (Designer): Claude analiza feedback de Circleback",
          "Designer conduce 5 think-aloud sessions para contexto profundo",
          "Designer refina prototipo en Cursor: estados, micro-interactions, edge cases"
        ],
        tools: "Cursor + Claude Code + Design System Repo + Circleback + Claude + Vercel",
        time: "1 semana vs 3 semanas"
      },
      roles: {
        pm: "Crea prototipo funcional con arquitectura Agent-First, valida 'qué quieren'",
        designer: "Analiza feedback, valida 'lo usarán consistentemente', refina UX",
        engineer: "Revisa viabilidad técnica"
      }
    },

    // FASE 4: Enhanced Prototype
    {
      title: "Fase 4: Enhanced Prototype",
      type: "phase",
      icon: <Code className="w-12 h-12 text-blue-600" />,
      oldMethod: {
        title: "Método Antiguo",
        items: [
          "Prototipo estático en Figma (no funcional)",
          "O prototipo en código tomando semanas",
          "Difícil de iterar"
        ]
      },
      newMethod: {
        title: "Método AI-Native",
        workflow: [
          "Designer utiliza Figma Make o Lovable para exploración y agilización del proceso de diseño UI",
          "Designer define el flujo y crea el diseño base en Figma",
          "Con el diseño base en Figma, se pasa a Cursor para continuar y crear el prototipo funcional",
          "Prompt a Cursor: 'Implementa este diseño de Figma manteniendo Design System'",
          "Añade micro-interactions, estados (loading, error, empty, success), manejo de errores, edge cases y elementos de confianza (indicadores de progreso, feedback claro)"
        ],
        tools: "Figma Make/Lovable + Figma + Cursor + Design System",
        time: "2 días vs 1 semana"
      },
      roles: {
        pm: "Entrega contexto y validación inicial, revisa resultado",
        designer: "Define flujo en Figma, implementa en Cursor, añade capa de deleite - AUTONOMÍA TOTAL",
        engineer: "No participa aún"
      }
    },

    // FASE 5: Edge Cases
    {
      title: "Fase 5: Integration & Edge Case Design",
      type: "phase",
      icon: <GitBranch className="w-12 h-12 text-blue-600" />,
      oldMethod: {
        title: "Método Antiguo",
        items: [
          "User flows dibujados en FigJam/Miro",
          "Lista mental de edge cases",
          "Descubres casos faltantes tarde (en dev o post-launch)"
        ]
      },
      newMethod: {
        title: "Método AI-Native",
        workflow: [
          "Claude Team Project 'Edge Cases' con contexto completo del sistema",
          "Designer prompt: 'Este es el flujo [código + Figma]. Identifica edge cases críticos'",
          "Claude lista: Casos felices, errores técnicos, estados vacíos, límites del sistema, casos extremos de datos",
          "Designer mapea en Miro, añade criterios de prioridad con Claude",
          "Implementa en Cursor los casos priorizados con componentes del Design System"
        ],
        tools: "Claude Team Project + Miro + Cursor + Design System",
        time: "3 días vs 2 semanas"
      },
      roles: {
        pm: "Valida priorización de casos y viabilidad",
        designer: "Mapea y diseña todos los edge cases - OWNERSHIP COMPLETO",
        engineer: "Revisa feasibility de casos extremos"
      }
    },

    // FASE 6: Design System & Code Handoff (Combinado)
    {
      title: "Fase 6: Design System Evolution & Seamless Handoff",
      type: "phase",
      icon: <Layers className="w-12 h-12 text-blue-600" />,
      oldMethod: {
        title: "Método Antiguo",
        items: [
          "Actualización manual y lenta de componentes",
          "Desincronización entre Figma y código",
          "Handoff manual con anotaciones en Figma",
          "Pérdida de contexto en traducción design → code",
          "Back-and-forth entre designer y engineer"
        ]
      },
      newMethod: {
        title: "Método AI-Native",
        workflow: [
          "Design System repo como source of truth (código + Storybook)",
          "Nuevos componentes: Designer crea en Figma → implementa en Cursor",
          "Prompt: 'Crea componente X siguiendo patterns del Design System'",
          "Deploy a Storybook automático (Vercel/Netlify)",
          "Claude Project con guidelines: 'Cómo crear componentes consistentes'",
          "NO HAY HANDOFF TRADICIONAL: Engineer recibe código production-ready",
          "Engineer solo hace: Integración backend, optimización, security review",
          "Proceso continuo de evolución con PRs pequeños y documentación automática"
        ],
        tools: "Cursor + Storybook + Design System Repo + Claude Project + GitHub + Vercel",
        time: "Continuo y asíncrono - sin meetings de handoff"
      },
      roles: {
        pm: "Valida que todo está listo para integración",
        designer: "OWNERSHIP TOTAL del Design System - crea, mantiene, evoluciona. Responde preguntas async sobre decisiones",
        engineer: "Revisa PRs de componentes críticos, integra backend, performance/security - NO reescribe frontend"
      }
    },

    // FASE 7: Metrics (antes Fase 8)
    {
      title: "Fase 7: Metrics & Continuous Iteration",
      type: "phase",
      icon: <TrendingUp className="w-12 h-12 text-blue-600" />,
      oldMethod: {
        title: "Método Antiguo",
        items: [
          "Analytics dispersos en múltiples dashboards",
          "Difícil correlación entre métricas y cambios",
          "Insights lento y manual"
        ]
      },
      newMethod: {
        title: "Método AI-Native",
        workflow: [
          "Post-launch: Tracking automático con Mixpanel/Amplitude",
          "Claude Team Project 'Product Analytics' con histórico de features",
          "Semanal: PM prompt 'Analiza comportamiento post-launch Feature X'",
          "Claude correlaciona: Adoption, Retention, Drop-off points, Sentiment en support tickets",
          "Genera dashboard sintético con insights accionables",
          "Feed insights al Product Strategy Project para próximas priorizaciones"
        ],
        tools: "Mixpanel/Amplitude + Claude Team Project + Support data",
        time: "Análisis continuo con insights semanales"
      },
      roles: {
        pm: "Análisis con Claude, define siguiente iteración",
        designer: "Analiza patrones de uso, propone mejoras UX",
        engineer: "Implementa instrumentación de tracking"
      }
    },

    // Slide Final: Key Principles
    {
      title: "Principios del Proceso AI-Native",
      type: "principles",
      principles: [
        {
          icon: <RefreshCw className="w-8 h-8 text-blue-600" />,
          title: "Iteración sobre Perfección",
          description: "Ship fast, learn fast. El proceso permite ciclos de 1-2 semanas vs meses."
        },
        {
          icon: <Users className="w-8 h-8 text-blue-600" />,
          title: "Roles Complementarios, No Secuenciales",
          description: "PM y Designer trabajan en paralelo con autonomía, no en cascada."
        },
        {
          icon: <Code className="w-8 h-8 text-blue-600" />,
          title: "Código es Diseño",
          description: "Designer escribe código production-ready. No hay 'handoff' real."
        },
        {
          icon: <Layers className="w-8 h-8 text-blue-600" />,
          title: "Context is King",
          description: "Claude Projects como memoria institucional. Cada decisión alimenta el siguiente ciclo."
        },
        {
          icon: <TrendingUp className="w-8 h-8 text-blue-600" />,
          title: "Data-Informed, Not Data-Driven",
          description: "IA acelera insights, pero la empatía humana guía decisiones finales."
        },
        {
          icon: <Zap className="w-8 h-8 text-blue-600" />,
          title: "Automation para Scale, Humans para Strategy",
          description: "IA automatiza ejecución táctica. Humanos definen dirección estratégica."
        }
      ]
    },

    // Slide: Análisis de Equipo Actual
    {
      title: "Estado Actual del Equipo Finkargo",
      type: "team-analysis",
      team: [
        {
          role: "AI Product Manager",
          current: "Conduce research, pero sin framework sistemático de síntesis",
          bottlenecks: [
            "Research sin estructura → insights superficiales",
            "Falta de contexto histórico consolidado",
            "Tiempo limitado para análisis estratégico profundo",
            "Arquitectura de código AI no optimizada para agentes"
          ],
          impact: "🟡 Impacto Medio - Ejecuta research pero calidad variable, necesita enfoque Agent-First"
        },
        {
          role: "Product Design",
          current: "Maneja múltiples productos con equipo pequeño (3 personas)",
          bottlenecks: [
            "Volumen alto de trabajo vs capacidad del equipo",
            "Research de PMs no genera insights accionables para diseño",
            "Tiempo limitado para trabajo estratégico (Design System, AI agents)",
            "Hay tiempos para research O para ejecución, pero no ambos al mismo tiempo"
          ],
          impact: "🔴 Impacto Alto - Bottleneck crítico en calidad de research y disponibilidad de tiempo"
        },
        {
          role: "Engineering Team",
          current: "Recibe specs de PM/Designer",
          bottlenecks: [
            "Handoff tradicional consume tiempo",
            "Edge cases descubiertos tarde en dev"
          ],
          impact: "🟢 Impacto Bajo - Puede absorber mejor handoff con AI-native process"
        }
      ],
      keyInsight: "🎯 BOTTLENECK CRÍTICO: La calidad del research limita la capacidad estratégica de todo el equipo."
    },

    // Slide: Análisis de Opciones de Contratación
    {
      title: "Estrategia de Contratación: ¿Qué Perfil Necesita Finkargo?",
      type: "hiring-recommendation",
      options: [
        {
          profile: "UX Researcher Senior",
          pros: [
            "Expertise profunda en metodología de research y síntesis de insights",
            "Eleva significativamente la calidad de insights para decisiones estratégicas",
            "Libera tiempo de Product Design y AI PMs para trabajo de alto valor estratégico",
            "Puede entrenar a AI PMs en research riguroso y metodología científica",
            "Establece framework sistemático de síntesis que falta actualmente",
            "Resuelve directamente el bottleneck crítico identificado (research de calidad variable)"
          ],
          cons: [
            "No ayuda directamente con ejecución de Design System o AI agents",
            "Costo de un senior full-time",
            "No reduce carga de trabajo inmediata en ejecución de diseño",
            "Requiere tiempo de onboarding para entender productos y usuarios de Finkargo"
          ],
          result: "Resuelve el bottleneck crítico de calidad de insights"
        },
        {
          profile: "Product Designer Mid",
          pros: [
            "Reduce carga de trabajo inmediata del equipo de Product Design",
            "Puede ayudar con implementación de Design System y componentes",
            "Aporta capacidad adicional de ejecución con Cursor y herramientas AI",
            "Más bandwidth para exploración y prototipado rápido",
            "Puede especializarse en áreas específicas (ej. interaction design, visual design)",
            "Costo menor que un Senior"
          ],
          cons: [
            "No resuelve la raíz del problema (research de baja calidad)",
            "Simplemente distribuye el trabajo, no elimina el bottleneck de insights",
            "Product Design seguiría siendo reviewer de research sin framework",
            "No aporta expertise en metodología de research",
            "Requiere mentoría y dirección de Product Design para trabajo estratégico"
          ],
          result: "Alivia síntomas de carga pero no cura el problema de insights"
        }
      ]
    },


    // Slide Final: Call to Action
    {
      title: "Next Steps Inmediatos",
      type: "next-steps",
      steps: [
        {
          priority: "P0",
          action: "Decidir sobre hiring de UX Researcher",
          owner: "Cata + Leadership",
          timeline: "Esta semana",
          why: "Es el unlock crítico para todo lo demás"
        },
        {
          priority: "P0",
          action: "Setup Claude Team Projects (Research Hub + Product Strategy)",
          owner: "Cata",
          timeline: "Próximos 5 días",
          why: "Infraestructura básica para empezar a capturar contexto"
        },
        {
          priority: "P1",
          action: "Implementar Circleback en próximas interviews",
          owner: "Cata + PMs",
          timeline: "Próxima semana",
          why: "Quick win para mejorar research quality inmediatamente"
        },
        {
          priority: "P1",
          action: "Product Design define con Tech flujos de Hand Off con Cursor y aplicación de mejores prácticas",
          owner: "Product Design + Engineering",
          timeline: "Próximos 7 días",
          why: "Optimizar proceso de entrega de código production-ready y establecer standards de calidad"
        },
        {
          priority: "P2",
          action: "Definir scope inicial de Design System repo",
          owner: "Cata",
          timeline: "Próximas 2 semanas",
          why: "Sentar bases para escalar diseño consistente"
        }
      ],
      conclusion: "El proceso AI-Native no es un switch, es una evolución iterativa. Empieza con research quality, escala con herramientas, y transforma la capacidad del equipo en 3-6 meses."
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const renderSlide = (slide) => {
    switch (slide.type) {
      case 'roles':
        return (
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">{slide.title}</h2>
            <div className="grid grid-cols-2 gap-8">
              {/* AI PM Card */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 shadow-lg border-2 border-blue-300">
                <div className="flex items-center mb-6">
                  <Users className="w-10 h-10 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">AI Product Manager</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-blue-900 mb-2">TERRITORIO:</p>
                    <p className="text-gray-800">{slide.content.pm.territory}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-blue-900 mb-2">HERRAMIENTAS:</p>
                    <p className="text-gray-800">{slide.content.pm.tools}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-blue-900 mb-2">OUTPUT:</p>
                    <p className="text-gray-800">{slide.content.pm.output}</p>
                  </div>
                  {slide.content.pm.approach && (
                    <div>
                      <p className="text-sm font-semibold text-blue-900 mb-2">ENFOQUE:</p>
                      <p className="text-gray-800">{slide.content.pm.approach}</p>
                    </div>
                  )}
                  <div className="pt-4 border-t-2 border-blue-300">
                    <p className="text-lg font-bold text-blue-900">{slide.content.pm.validates}</p>
                  </div>
                </div>
              </div>

              {/* Designer Card */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 shadow-lg border-2 border-purple-300">
                <div className="flex items-center mb-6">
                  <Zap className="w-10 h-10 text-purple-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">Product Designer</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-purple-900 mb-2">TERRITORIO:</p>
                    <p className="text-gray-800">{slide.content.designer.territory}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-purple-900 mb-2">HERRAMIENTAS:</p>
                    <p className="text-gray-800">{slide.content.designer.tools}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-purple-900 mb-2">OUTPUT:</p>
                    <p className="text-gray-800">{slide.content.designer.output}</p>
                  </div>
                  <div className="pt-4 border-t-2 border-purple-300">
                    <p className="text-lg font-bold text-purple-900">{slide.content.designer.validates}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'overview':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">{slide.title}</h2>
            <div className="grid grid-cols-1 gap-4">
              {slide.phases.map((phase, idx) => (
                <div key={idx} className="bg-white rounded-lg p-6 shadow-md border-l-4 border-blue-600 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl">
                        {phase.num}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{phase.name}</h3>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">{phase.time}</div>
                      <div className="text-sm text-gray-500 line-through">{phase.oldTime}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'phase':
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-4 mb-6">
              {slide.icon}
              <h2 className="text-4xl font-bold text-gray-900">{slide.title}</h2>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {/* Old Method */}
              <div className="bg-red-50 rounded-lg p-6 border-2 border-red-200">
                <h3 className="text-xl font-bold text-red-900 mb-4">{slide.oldMethod.title}</h3>
                <ul className="space-y-3">
                  {slide.oldMethod.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">✗</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* New Method */}
              <div className="bg-green-50 rounded-lg p-6 border-2 border-green-200">
                <h3 className="text-xl font-bold text-green-900 mb-4">{slide.newMethod.title}</h3>
                <div className="space-y-4">
                  <ol className="space-y-2">
                    {slide.newMethod.workflow.map((step, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-green-600 font-bold mr-2">{idx + 1}.</span>
                        <span className="text-gray-700">{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="pt-4 border-t border-green-300">
                    <p className="text-sm font-semibold text-green-900">🛠️ {slide.newMethod.tools}</p>
                    <p className="text-sm font-bold text-green-900 mt-2">⚡ {slide.newMethod.time}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Roles */}
            <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Distribución de Roles</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="font-bold text-blue-900 mb-2">AI PM:</p>
                  <p className="text-sm text-gray-700">{slide.roles.pm}</p>
                </div>
                <div>
                  <p className="font-bold text-purple-900 mb-2">Designer:</p>
                  <p className="text-sm text-gray-700">{slide.roles.designer}</p>
                </div>
                <div>
                  <p className="font-bold text-gray-700 mb-2">Engineer:</p>
                  <p className="text-sm text-gray-700">{slide.roles.engineer}</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'principles':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">{slide.title}</h2>
            <div className="grid grid-cols-2 gap-6">
              {slide.principles.map((principle, idx) => (
                <div key={idx} className="bg-white rounded-lg p-6 shadow-md border-l-4 border-blue-600 hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">{principle.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{principle.title}</h3>
                      <p className="text-gray-700">{principle.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );


      case 'next-steps':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">{slide.title}</h2>
            <div className="space-y-4">
              {slide.steps.map((step, idx) => (
                <div key={idx} className="bg-white rounded-lg p-6 shadow-md border-l-4 border-blue-600">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        step.priority === 'P0' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {step.priority}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900">{step.action}</h3>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="font-semibold text-gray-600">Owner:</p>
                      <p className="text-gray-800">{step.owner}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-600">Timeline:</p>
                      <p className="text-gray-800">{step.timeline}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-600">Por qué:</p>
                      <p className="text-gray-800">{step.why}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border-l-4 border-blue-600">
              <p className="text-lg text-gray-800 font-semibold">{slide.conclusion}</p>
            </div>
          </div>
        );

      case 'team-analysis':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">{slide.title}</h2>
            <div className="space-y-4">
              {slide.team.map((member, idx) => (
                <div key={idx} className="bg-white rounded-lg p-6 shadow-md border-l-4 border-blue-600">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{member.role}</h3>
                      <p className="text-sm text-gray-600 italic mt-1">{member.current}</p>
                    </div>
                    <span className="text-2xl">{member.impact.includes('🔴') ? '🔴' : member.impact.includes('🟡') ? '🟡' : '🟢'}</span>
                  </div>
                  <div className="mb-3">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Bottlenecks:</p>
                    <ul className="space-y-1">
                      {member.bottlenecks.map((bottleneck, bidx) => (
                        <li key={bidx} className="flex items-start text-sm">
                          <span className="text-red-600 mr-2 mt-1">•</span>
                          <span className="text-gray-700">{bottleneck}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-gray-200">
                    <p className="text-sm font-semibold text-gray-800">{member.impact}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6 border-l-4 border-red-600 mt-6">
              <p className="text-lg font-bold text-gray-900">{slide.keyInsight}</p>
            </div>
          </div>
        );

      case 'hiring-recommendation':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">{slide.title}</h2>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              {slide.options.map((option, idx) => (
                <div key={idx} className="rounded-lg p-6 border-2 bg-blue-50 border-blue-400">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{option.profile}</h3>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-green-700 mb-1">PROS:</p>
                      <ul className="space-y-1">
                        {option.pros.map((pro, pidx) => (
                          <li key={pidx} className="text-xs text-gray-700 flex items-start">
                            <span className="text-green-600 mr-1">+</span>
                            <span>{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-red-700 mb-1">CONTRAS:</p>
                      <ul className="space-y-1">
                        {option.cons.map((con, cidx) => (
                          <li key={cidx} className="text-xs text-gray-700 flex items-start">
                            <span className="text-red-600 mr-1">-</span>
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t">
                    <p className="text-sm font-bold text-gray-900">{option.result}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return <div>Unknown slide type</div>;
    }
  };

  return (
    <div className="w-full h-screen bg-gray-50 flex flex-col">
      <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Layers className="w-8 h-8 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">Proceso AI-Native de Product Design (7 Fases)</span>
        </div>
        <div className="text-sm text-gray-600">
          Slide {currentSlide + 1} de {slides.length}
        </div>
      </div>

      <div className="flex-1 overflow-auto px-12 py-8">
        <div className="max-w-7xl mx-auto">
          {renderSlide(slides[currentSlide])}
        </div>
      </div>

      <div className="bg-white border-t border-gray-200 px-8 py-4 flex items-center justify-between">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
            currentSlide === 0
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Anterior</span>
        </button>

        <div className="flex items-center space-x-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentSlide
                  ? 'bg-blue-600 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
            currentSlide === slides.length - 1
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          <span>Siguiente</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Presentation;
