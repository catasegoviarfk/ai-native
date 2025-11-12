import { useState } from 'react';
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
          territory: "Problem Space, Business Viability, Technical Feasibility",
          tools: "Claude Projects, Cursor, Claude Code, Analytics AI",
          output: "Prototipos funcionales, PRDs con data, Dashboards",
          validates: "¿Funciona? ¿Es viable?"
        },
        designer: {
          territory: "Solution Space, Human Desirability, Interaction Choreography",
          tools: "Cursor, Figma AI, Circleback, Claude Projects",
          output: "Código production-ready UX, Design Systems, Research insights, Producto que se integra a la experiencia y se entiende fácilmente",
          validates: "¿Se usará? ¿Se amará?"
        }
      }
    },

    // Slide 2: Overview del Proceso
    {
      title: "El Proceso de 8 Fases",
      type: "overview",
      phases: [
        { num: "1", name: "Research & Problem Discovery", time: "1 día", oldTime: "1 semana" },
        { num: "2", name: "Problem Prioritization", time: "2 días", oldTime: "1 semana" },
        { num: "3", name: "Validation & Prototyping", time: "1 semana", oldTime: "3 semanas" },
        { num: "4", name: "Enhanced Prototype", time: "2 días", oldTime: "1 semana" },
        { num: "5", name: "Integration & Edge Cases", time: "3 días", oldTime: "2 semanas" },
        { num: "6", name: "Design System Evolution", time: "Continuo", oldTime: "Continuo" },
        { num: "7", name: "Code & Handoff", time: "Async", oldTime: "2-3 días" },
        { num: "8", name: "Metrics & Iteration", time: "Continuo", oldTime: "Continuo" }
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
        pm: "Prepara análisis con Claude pre-meeting, facilita priorización en Jira",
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
          "SEMANA 1 (PM): Cursor + Claude Code + Design System repo → prototipo funcional on-brand en 1 día",
          "Deploy a Vercel, compartir con 20-30 usuarios (no 10)",
          "Validation calls con Circleback grabando",
          "SEMANA 2 (Designer): Claude analiza feedback de Circleback",
          "Designer conduce 5 think-aloud sessions para contexto profundo",
          "Designer refina prototipo en Cursor: estados, micro-interactions, edge cases"
        ],
        tools: "Cursor + Claude Code + Design System Repo + Circleback + Claude + Vercel",
        time: "1 semana vs 3 semanas"
      },
      roles: {
        pm: "Crea prototipo funcional, valida 'qué quieren'",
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
          "Designer trabaja en Cursor implementando el prototipo",
          "En Claude Team Project 'Edge Cases Library': Prompt para identificar edge cases basándose en bugs históricos y support tickets",
          "Designer mapea flows críticos en Miro y diseña recovery paths para cada edge case",
          "Claude genera microcopy y código para implementar manejo de errores",
          "Designer implementa directamente en Cursor"
        ],
        tools: "Cursor + Claude Team Project + Miro",
        time: "3 días vs 2 semanas"
      },
      roles: {
        pm: "Revisa y prioriza edge cases",
        designer: "Identifica edge cases con Claude, diseña recovery paths user-friendly, implementa en Cursor",
        engineer: "Revisa viabilidad de solutions"
      }
    },

    // FASE 6: Design System
    {
      title: "Fase 6: Design System Evolution",
      type: "phase",
      icon: <Settings className="w-12 h-12 text-blue-600" />,
      oldMethod: {
        title: "Método Antiguo",
        items: [
          "Semanas diseñando componentes desde cero",
          "Design System creado manualmente",
          "Handoff con redlines y specs"
        ]
      },
      newMethod: {
        title: "Método AI-Native",
        workflow: [
          "Claude Team Project 'Design System' con documentación completa de componentes existentes",
          "Para nuevo componente: Prompt a Claude con use case específico",
          "Claude genera specs basándose en DS existente (mantiene consistencia automática)",
          "Designer construye en Figma e implementa en Cursor, añade al DS repo"
        ],
        tools: "Claude Team Project + Figma + Cursor + Design System Repo",
        time: "Evolución continua y consistente"
      },
      roles: {
        pm: "No participa",
        designer: "Define principios, usa Claude para specs, implementa y documenta nuevos componentes",
        engineer: "Revisa código, optimizaciones"
      }
    },

    // FASE 7: Handoff
    {
      title: "Fase 7: Code & Engineering Handoff",
      type: "phase",
      icon: <FileText className="w-12 h-12 text-blue-600" />,
      oldMethod: {
        title: "Método Antiguo",
        items: [
          "Figma file + redlines + reunión de handoff",
          "Engineer reconstruye todo desde cero",
          "Inconsistencias inevitables",
          "Semanas de back-and-forth"
        ]
      },
      newMethod: {
        title: "Método AI-Native (Code-First Handoff)",
        workflow: [
          "Designer entrega branch en GitHub con frontend 80% implementado",
          "Prompt a Claude: 'Generate handoff doc for PR [link]' - genera docs, props, edge cases, testing checklist",
          "Post en Slack con link a PR (no reunión necesaria)",
          "Engineer refactoriza: limpia código, conecta backend, añade tests, optimiza"
        ],
        tools: "Cursor + GitHub + Claude + Slack",
        time: "Async (50-70% tiempo ahorrado)"
      },
      roles: {
        pm: "Solo review final antes de prod",
        designer: "Handoff async con docs completos, disponible para Q&A en PR",
        engineer: "Refactor (no construir desde 0), backend, performance, security, tests"
      }
    },

    // FASE 8: Metrics
    {
      title: "Fase 8: Metrics & Continuous Iteration",
      type: "phase",
      icon: <TrendingUp className="w-12 h-12 text-blue-600" />,
      oldMethod: {
        title: "Método Antiguo",
        items: [
          "Métricas definidas 'al ojo'",
          "Dashboards configurados manualmente post-launch",
          "Análisis reactivo",
          "Research ad-hoc cuando algo 'se siente mal'"
        ]
      },
      newMethod: {
        title: "Método AI-Native (Self-Improving Loop)",
        workflow: [
          "Claude Team Project 'Product Analytics' analiza métricas semanales vs success criteria",
          "Claude identifica trends, anomalies y categoriza user feedback de surveys/tickets",
          "Weekly review: PM + Designer deciden según análisis",
          "Quick Fix (Designer implementa en Cursor en 1-2 días) o Deep Problem (volver a research)"
        ],
        tools: "Claude Team Project + Cursor + Analytics tools",
        time: "Iteración continua, fixes en días (no semanas)"
      },
      roles: {
        pm: "Define success criteria, prioriza Quick Fix vs Deep Work",
        designer: "Implementa quick fixes autónomamente, analiza feedback con Claude",
        engineer: "Solo entra en deep changes o performance issues"
      }
    },

    // Slide: Claude Projects Setup
    {
      title: "Claude Team Projects: Tu Knowledge Base",
      type: "projects",
      content: [
        {
          name: "User Research Hub",
          purpose: "Repositorio central de investigaciones",
          knowledge: "Interview transcripts, Personas, Journey maps, Product context, Analytics históricos",
          access: "PM + Designers + Engineers (read)",
          prompts: ["¿Qué hemos aprendido sobre [topic]?", "Resume pain points de [user segment]"]
        },
        {
          name: "Product Strategy",
          purpose: "Contexto de negocio y priorización",
          knowledge: "Company OKRs, Roadmap, Competitive analysis, Feature performance histórico",
          access: "PM + Design Leads + Eng Leads",
          prompts: ["Analiza esta oportunidad vs strategy", "Compara estas 3 features"]
        },
        {
          name: "Design System",
          purpose: "Living documentation del DS",
          knowledge: "Component docs, Design principles, Brand guidelines, Code examples",
          access: "Todo el equipo",
          prompts: ["Necesito componente para [use case]", "Identifica inconsistencias"]
        },
        {
          name: "Edge Cases Library",
          purpose: "Repositorio de escenarios y errores",
          knowledge: "Historical bugs, Support tickets, API docs, Recovery path examples",
          access: "Designers + Engineers",
          prompts: ["Edge cases para [feature]?", "Cómo manejamos [error] en otros features?"]
        },
        {
          name: "Product Analytics",
          purpose: "Tracking y análisis de métricas",
          knowledge: "Analytics exports, A/B test results, User feedback, Success criteria",
          access: "PM + Designers",
          prompts: ["Analiza performance de [feature]", "Qué causa drop-off en [step]?"]
        }
      ]
    },

    // Slide: El Nuevo Mapa de Valor
    {
      title: "El Nuevo Mapa de Valor: Designer vs PM",
      type: "value-map",
      comparison: {
        aspect: [
          { label: "Pregunta Core", pm: "¿Funciona? ¿Es viable?", designer: "¿Se usará? ¿Se amará? ¿Realmente resuelve el dolor del usuario?" },
          { label: "Valida", pm: "Si resuelve el problema", designer: "Si se adopta y retiene" },
          { label: "Prototypes", pm: "Funcional pero básico", designer: "Entendible y usable" },
          { label: "Focus", pm: "Speed-to-learn", designer: "Craft-to-delight" },
          { label: "Herramientas", pm: "Claude + Cursor + Claude Code", designer: "Cursor + Figma (experience)" },
          { label: "Output", pm: "Prototipo de validación", designer: "Producto que se integra a la experiencia y se entiende fácilmente" },
          { label: "Métrica Éxito", pm: "Conversion + Activation rate + Feature adoption", designer: "Retention + NPS + Task completion rate + Time-to-value" }
        ]
      },
      conclusion: "PM valida 'si funciona', Designer asegura 'si se usa y se ama'. No compiten, complementan."
    },

    // Slide: Análisis del Equipo Actual
    {
      title: "Situación Actual del Equipo: Bottlenecks Identificados",
      type: "team-analysis",
      team: [
        {
          role: "Product Design Lead",
          current: "Full product design hands-on + reuniones administrativas",
          bottlenecks: [
            "Reuniones administrativas + hands-on",
            "No hay suficiente tiempo para strategic design decisions",
            "No puede estar en todas las entrevistas de usuarios"
          ],
          impact: "🟡 Balance necesario: Ejecución esencial en equipo pequeño, pero limita tiempo estratégico"
        },
        {
          role: "Product Designer Mid-Senior",
          current: "Full product designer con habilidad en UI y Cursor",
          bottlenecks: [
            "Día a día en tareas de ejecución UI/Cursor",
            "No es tan senior en research ni puede apoyar en entrevistas por tiempo",
            "No tiene espacio para crecer en research/strategy"
          ],
          impact: "🟡 Skill bien usado, pero sobrecargado en ejecución"
        },
        {
          role: "Product Managers",
          current: "Hacen investigación y prototipos funcionales",
          bottlenecks: [
            "Investigación sin depurar: insights superficiales",
            "No capturan matices emocionales y contextuales",
            "Prototipos sesgados al probarlos",
            "IA ayuda a sintetizar, pero no captura lo que no se preguntó"
          ],
          impact: "🔴 CRÍTICO: Research de baja calidad = decisiones sobre fundamento débil"
        }
      ],
      keyInsight: "El problema NO es falta de velocidad de ejecución (UI/Cursor). El problema es CALIDAD de insights que informan qué construir."
    },

    // Slide: Por qué UX Researcher Senior
    {
      title: "Análisis de Opciones de Contratación",
      type: "hiring-recommendation",
      options: [
        {
          profile: "Product Designer Jr-Mid",
          pros: ["Ayuda con ejecución UI/Cursor", "Escala producción", "Libera tiempo del equipo actual"],
          cons: ["NO resuelve problema de research quality", "Añade carga de mentoría", "El bottleneck de research quality se mantiene"],
          result: "Optimización local: Más velocidad, misma calidad"
        },
        {
          profile: "UX Researcher Senior",
          pros: [
            "Resuelve problema crítico: Research quality",
            "Multiplica impacto de todo el equipo (PMs + Designers)",
            "Valida/corrige investigación de PMs",
            "Identifica dolores reales que IA + PM no ven",
            "Capacita al equipo en research best practices"
          ],
          cons: ["No ayuda con UI/Cursor (pero con IA esto es menos crítico)"],
          result: "Solución sistémica: Mejor fundamento para todas las decisiones"
        }
      ],
      whyResearcher: {
        title: "Por qué UX Researcher es crítico en proceso AI-Native:",
        reasons: [
          {
            point: "Research es el nuevo cuello de botella de CALIDAD",
            detail: "IA acelera ejecución (prototipos en días). Pero si construyes rápido lo INCORRECTO, pierdes más que antes. Research de calidad no tiene shortcut con IA."
          },
          {
            point: "Garbage In, Garbage Out",
            detail: "Claude sintetiza brillantemente, pero no puede interpretar lo que no fue capturado. PMs no están entrenados para capturar: matices, modelos mentales, contexto emocional, contradicciones."
          },
          {
            point: "Capacita al equipo de producto",
            detail: "UX Researcher puede entrenar a PMs y Designers en research best practices, mejorando la calidad de investigación que hace todo el equipo. Research se vuelve capability del equipo."
          },
          {
            point: "Multiplicador de fuerza para el equipo",
            detail: "Entrena a PMs, valida research, mejora decisiones. Research se vuelve capability del equipo, no dependencia de 1 persona."
          }
        ]
      },
      whyDesigner: {
        title: "Por qué Product Designer Jr-Mid:",
        reasons: [
          {
            point: "Escala la capacidad de ejecución",
            detail: "Ayuda con UI/Cursor, liberando tiempo del equipo actual para tareas más complejas y estratégicas."
          },
          {
            point: "Permite especialización",
            detail: "El Designer Mid-Senior puede enfocarse en proyectos más complejos mientras Jr-Mid maneja implementaciones más directas."
          },
          {
            point: "Inversión más accesible",
            detail: "Costo menor que un Senior Researcher, permitiendo escalar el equipo con menor inversión inicial."
          }
        ]
      },
      action: "Evaluar según prioridad: ¿Mejorar calidad de decisiones (Researcher) o escalar velocidad de ejecución (Designer)?"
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
              <div className="bg-blue-50 rounded-lg p-6 border-t-4 border-blue-600">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Product Manager</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Territorio:</p>
                    <p className="text-gray-800">{slide.content.pm.territory}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Herramientas:</p>
                    <p className="text-gray-800">{slide.content.pm.tools}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Output:</p>
                    <p className="text-gray-800">{slide.content.pm.output}</p>
                  </div>
                  <div className="pt-2 border-t-2 border-blue-200">
                    <p className="text-lg font-bold text-blue-900">{slide.content.pm.validates}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-purple-50 rounded-lg p-6 border-t-4 border-purple-600">
                <h3 className="text-2xl font-bold text-purple-900 mb-4">Product Designer</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Territorio:</p>
                    <p className="text-gray-800">{slide.content.designer.territory}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Herramientas:</p>
                    <p className="text-gray-800">{slide.content.designer.tools}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Output:</p>
                    <p className="text-gray-800">{slide.content.designer.output}</p>
                  </div>
                  <div className="pt-2 border-t-2 border-purple-200">
                    <p className="text-lg font-bold text-purple-900">{slide.content.designer.validates}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'overview':
        return (
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">{slide.title}</h2>
            <div className="space-y-3">
              {slide.phases.map((phase, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4 border-l-4 border-blue-600 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl font-bold text-blue-600">{phase.num}</span>
                      <span className="text-lg font-semibold text-gray-900">{phase.name}</span>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Antes</p>
                        <p className="text-red-600 font-semibold line-through">{phase.oldTime}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Ahora</p>
                        <p className="text-green-600 font-bold text-xl">{phase.time}</p>
                      </div>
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
            
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="bg-red-50 rounded-lg p-6 border-l-4 border-red-600">
                <h3 className="text-xl font-bold text-red-900 mb-4">{slide.oldMethod.title}</h3>
                <ul className="space-y-2">
                  {slide.oldMethod.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-600">
                <h3 className="text-xl font-bold text-green-900 mb-4">{slide.newMethod.title}</h3>
                <div className="space-y-3">
                  {slide.newMethod.workflow.map((step, idx) => (
                    <div key={idx} className="flex items-start">
                      <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-gray-700 text-sm">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-600">
              <p className="text-sm font-semibold text-gray-700">
                <span className="text-blue-900">Herramientas:</span> {slide.newMethod.tools}
              </p>
              <p className="text-sm font-semibold text-gray-700 mt-2">
                <span className="text-blue-900">Tiempo:</span> {slide.newMethod.time}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="font-bold text-gray-900 mb-3">Cambio de Roles:</h4>
              <div className="space-y-2 text-sm">
                <p><span className="font-semibold text-blue-600">PM:</span> {slide.roles.pm}</p>
                <p><span className="font-semibold text-purple-600">Designer:</span> {slide.roles.designer}</p>
                <p><span className="font-semibold text-gray-600">Engineer:</span> {slide.roles.engineer}</p>
              </div>
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">{slide.title}</h2>
            <div className="space-y-4">
              {slide.content.map((project, idx) => (
                <div key={idx} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-5 border-l-4 border-blue-600">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{project.name}</h3>
                    <span className="text-sm bg-blue-600 text-white px-3 py-1 rounded-full">{project.access}</span>
                  </div>
                  <p className="text-sm text-gray-600 italic mb-2">{project.purpose}</p>
                  <p className="text-sm text-gray-700 mb-3"><span className="font-semibold">Knowledge:</span> {project.knowledge}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.prompts.map((prompt, pidx) => (
                      <span key={pidx} className="text-xs bg-white px-3 py-1 rounded-full border border-blue-300 text-gray-700">
                        "{prompt}"
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'value-map':
        return (
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">{slide.title}</h2>
            <div className="overflow-hidden rounded-lg border-2 border-gray-300">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">Aspecto</th>
                    <th className="px-6 py-4 text-left font-bold text-blue-900">Product Manager</th>
                    <th className="px-6 py-4 text-left font-bold text-purple-900">Product Designer</th>
                  </tr>
                </thead>
                <tbody>
                  {slide.comparison.aspect.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 font-semibold text-gray-700 border-r">{row.label}</td>
                      <td className="px-6 py-4 text-gray-800">{row.pm}</td>
                      <td className="px-6 py-4 text-gray-800">{row.designer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 border-2 border-purple-600">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{slide.whyResearcher.title}</h3>
                <div className="space-y-3">
                  {slide.whyResearcher.reasons.map((reason, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-3 shadow-sm">
                      <p className="font-bold text-purple-900 mb-1 text-sm">{idx + 1}. {reason.point}</p>
                      <p className="text-xs text-gray-700">{reason.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-6 border-2 border-green-600">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{slide.whyDesigner.title}</h3>
                <div className="space-y-3">
                  {slide.whyDesigner.reasons.map((reason, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-3 shadow-sm">
                      <p className="font-bold text-green-900 mb-1 text-sm">{idx + 1}. {reason.point}</p>
                      <p className="text-xs text-gray-700">{reason.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-blue-600 text-white rounded-lg p-6 text-center mt-6">
              <p className="text-xl font-bold">{slide.action}</p>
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
          <span className="text-xl font-bold text-gray-900">Proceso AI-Native de Product Design</span>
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