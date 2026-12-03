# Memories

**Memories** es un sistema operativo personal inteligente que combina un asistente de IA con un centro de control personal. Busca conectar información, memoria, decisiones y acciones para ayudar a las personas a comprender su contexto y gestionar mejor su vida.

> **Principio central: la IA propone; la persona decide y autoriza.**

## Fuente de verdad

La visión, especificación funcional, roadmap y registro de decisiones se mantienen en el [Centro de Proyecto de Memories en Notion](https://app.notion.com/p/42a2205363a58190bc66d7e6d1439d2c).

Este repositorio es la fuente del código y la documentación técnica. Antes de cualquier tarea sustancial, consulta ambos lugares y comprueba que el código coincide con las decisiones aprobadas. Si hay contradicciones, no asumas: detén el cambio y acláralas.

## Reglas de trabajo

Estas reglas aplican a toda persona o agente que investigue, diseñe, documente o programe Memories.

1. **Revisar antes de actuar.** Consultar el estado vigente en Notion y el estado real del repositorio antes de iniciar una tarea sustancial.
2. **Respetar lo aprobado.** Las decisiones explícitamente aprobadas prevalecen sobre propuestas e ideas anteriores. Nadie debe cambiarlas unilateralmente.
3. **Distinguir certeza y propuesta.** Separar hechos confirmados, decisiones aprobadas, propuestas, hipótesis y asuntos pendientes. Nunca presentar una propuesta como una decisión tomada.
4. **Android primero.** Priorizar teléfonos Android y probar la experiencia en pantallas móviles reales. Mantener una interfaz adaptable a escritorio.
5. **Identidad y arquitectura propias.** Construir Memories desde cero. Se puede estudiar software existente para aprender patrones y comparar enfoques, pero no adoptar repositorios ajenos como base del producto. Respetar sus licencias.
6. **Alcance controlado.** Priorizar entregas pequeñas, útiles y verificables. Una capacidad funcional probada vale más que muchas funciones incompletas.
7. **Complejidad justificada.** No añadir funciones, tecnologías, dependencias o capas arquitectónicas solo porque sean interesantes. Toda complejidad debe resolver una necesidad real.
8. **Costos bajos.** Priorizar herramientas gratuitas, alternativas abiertas y costos operativos reducidos. Evaluar costos, límites y alternativas antes de incorporar servicios de pago.
9. **Comunicación clara.** Explicar en español los términos técnicos nuevos y no asumir conocimientos que no se hayan establecido.
10. **Decisiones documentadas.** Registrar cambios importantes de arquitectura, alcance, dependencias, seguridad y experiencia, explicando sus motivos y consecuencias.
11. **Portabilidad y proveedores.** No incorporar servicios cerrados, proveedores de IA o dependencias críticas sin evaluar privacidad, costos, límites, alternativas y posibilidad de migración.
12. **Control del usuario.** La IA puede analizar, recomendar y preparar acciones. Las operaciones sensibles, externas o irreversibles requieren autorización explícita. No implementar autonomía para ejecutarlas sin aprobación.
13. **Fases verificables.** Cada fase debe cerrar con un resultado ejecutable o verificable, pruebas realizadas, limitaciones conocidas y documentación actualizada.
14. **Separación de proyectos.** No mezclar Memories con VOX ni con otros productos. Toda integración futura debe ser explícita, desacoplada y aprobada.
15. **Inspeccionar antes de modificar.** Revisar archivos, módulos, ramas y configuración antes de reemplazar, eliminar o reestructurar. Evitar sobrescribir trabajo existente y preferir soluciones completas y seguras frente a parches innecesarios.

## Flujo obligatorio de trabajo

Para cada tarea:

1. **Entender:** revisar objetivo, contexto, decisiones relacionadas y estado actual.
2. **Delimitar:** definir qué se cambiará y qué queda fuera del alcance.
3. **Proponer:** presentar alternativas si hay decisiones relevantes pendientes. No implementar cambios de producto no aprobados.
4. **Implementar:** realizar el cambio mínimo que resuelva el objetivo, manteniendo coherencia y seguridad.
5. **Verificar:** ejecutar pruebas pertinentes y comprobar el resultado en el entorno objetivo; Android cuando corresponda.
6. **Documentar:** actualizar documentación técnica y registrar nuevas decisiones en Notion.
7. **Entregar:** resumir cambios, pruebas, limitaciones, riesgos y siguientes pasos.

### Antes de modificar código

- Confirmar la rama activa y el estado de los cambios existentes.
- Leer los archivos relacionados y entender sus dependencias.
- No borrar, reiniciar ni reemplazar estructuras sin justificación y autorización.
- No inventar variables de entorno, credenciales, endpoints ni configuraciones.
- Nunca subir secretos, claves privadas, tokens ni datos personales.
- No afirmar que algo funciona si no se ha probado.
- No introducir dependencias nuevas sin explicar por qué son necesarias.

## Principios del producto

- **Memoria útil y controlable:** recordar contexto relevante y permitir inspeccionarlo, corregirlo y eliminarlo.
- **Continuidad:** conectar conversaciones, proyectos y objetivos sin obligar a repetir información.
- **Transparencia:** explicar el origen de recuerdos y recomendaciones y señalar la incertidumbre.
- **Autorización:** ninguna acción importante se ejecuta sin aprobación de la persona.
- **Privacidad y seguridad:** proteger los datos personales desde el diseño.
- **Utilidad antes que espectáculo:** resolver necesidades reales sin complejidad decorativa.

## Alcance y prioridades actuales

- Público inicial: personas individuales.
- Producto: combinación de asistente inteligente y centro de control personal.
- Plataforma prioritaria: Android, con adaptación a escritorio.
- Prioridad inicial: memoria e inteligencia contextual.
- Autonomía: propone y espera autorización; no ejecuta acciones importantes por iniciativa propia.

El MVP busca validar que la memoria contextual mejora la continuidad y utilidad del asistente. Su alcance funcional previsto incluye:

- Autenticación y cuenta personal.
- Asistente conversacional e historial.
- Identificación, clasificación y almacenamiento de recuerdos.
- Recuperación de recuerdos relevantes y búsqueda.
- Inspección, corrección y eliminación de recuerdos.
- Contexto básico de proyectos, tareas y objetivos.
- Propuestas de acciones sujetas a autorización.
- Registro de actividad y controles del usuario.

Las tecnologías, proveedores, arquitectura detallada y decisiones de despliegue siguen sujetas a validación y aprobación. Una opción mencionada en una propuesta técnica no se convierte automáticamente en decisión definitiva.

## Etiquetas para documentar el estado

- **Aprobado:** decisión confirmada por el responsable del producto.
- **Propuesto:** alternativa recomendada, pendiente de aprobación.
- **Hipótesis:** idea que requiere investigación o validación.
- **Pendiente:** pregunta sin resolución.
- **Descartado:** alternativa evaluada que no se seguirá; documentar el motivo.

## Límites para agentes de IA y colaboradores

Todo agente o colaborador debe:

- Trabajar dentro del objetivo y alcance solicitado.
- Consultar antes de cambiar producto, arquitectura, costos, privacidad o alcance.
- No ejecutar acciones externas, destructivas o irreversibles sin autorización explícita.
- No inventar resultados de pruebas, revisiones o integraciones.
- Señalar riesgos, contradicciones y dudas en vez de ocultarlos.
- Preferir la solución más sencilla que cumpla los requisitos sin bloquear la evolución futura.
- Entregar cambios explicables, revisables y verificables.

---

## Aplicación y autenticación

La primera implementación de interfaz usa React, TypeScript y Vite para materializar el diseño creado en MagicPath. Esta elección permite ejecutar la interfaz; no aprueba automáticamente el resto de decisiones técnicas que siguen pendientes en Notion.

- [Guía de autenticación](docs/AUTHENTICATION.md)
- Paleta aprobada: negro profundo `#101114`, grafito `#24262B`, naranja `#F07825`, acero `#A7ADB7` y plata `#E5E7EB`.
- Pantalla responsive con robot metálico CSS.
- Supabase Auth preparado para email/contraseña y OAuth Google, Facebook y GitHub.

Para ejecutar localmente:

```bash
npm install
cp .env.example .env.local
# Completa las variables de Supabase en .env.local
npm run dev
```

**Estado de esta entrega:** rama `feat/authentication-foundation`, PR abierto hacia `main`. La autenticación requiere credenciales y configuración de Supabase. No declarar el build verificado hasta ejecutar `npm run typecheck` y `npm run build`.

---

**Documento vivo:** este README resume las reglas operativas. Notion conserva la especificación completa, el roadmap y el registro de decisiones. Cuando una regla cambie, actualizar primero la fuente de verdad y después reflejar el cambio aquí.
