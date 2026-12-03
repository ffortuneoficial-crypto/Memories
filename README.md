# Memories

**Memories** es un sistema operativo personal inteligente que combina un asistente de IA con un centro de control personal. Busca conectar información, memoria, decisiones y acciones para ayudar a las personas a comprender su contexto y gestionar mejor su vida.

> **Principio central: la IA propone; la persona decide y autoriza.**

## Estado del repositorio

Primera base de aplicación y autenticación en construcción. La interfaz prioriza Android y se adapta a escritorio.

- [Centro de Proyecto en Notion](https://app.notion.com/p/42a2205363a58190bc66d7e6d1439d2c): visión, alcance, roadmap y decisiones.
- [Identidad visual aprobada](https://app.notion.com/p/42b2205363a581e3979bd2d7dd544b72): paleta y dirección de interfaz.
- [Guía de autenticación](docs/AUTHENTICATION.md): instalación, variables y configuración de Supabase.

## Identidad visual aprobada

| Token | HEX | Uso |
| --- | --- | --- |
| Negro profundo | `#101114` | Fondo |
| Grafito | `#24262B` | Paneles |
| Naranja Memories | `#F07825` | Acciones y acentos |
| Acero | `#A7ADB7` | Bordes y detalles |
| Plata clara | `#E5E7EB` | Texto principal |

## Inicio rápido

```bash
npm install
cp .env.example .env.local
# Completa las variables de Supabase en .env.local
npm run dev
```

Consulta [docs/AUTHENTICATION.md](docs/AUTHENTICATION.md) antes de configurar proveedores.

## Reglas de trabajo

1. Consultar Notion y el estado real del repositorio antes de cambios sustanciales.
2. Las decisiones aprobadas prevalecen sobre propuestas.
3. Separar hechos, decisiones, propuestas, hipótesis y pendientes.
4. Android primero; escritorio adaptable.
5. Construir identidad y arquitectura propias.
6. Priorizar entregas pequeñas y verificables.
7. Justificar toda complejidad y dependencia.
8. Priorizar opciones gratuitas y costos bajos.
9. Explicar términos técnicos en español.
10. Documentar decisiones importantes.
11. Evaluar privacidad, costos y portabilidad de proveedores.
12. La IA propone; el usuario autoriza las acciones importantes.
13. No declarar una tarea terminada sin verificarla.
14. Mantener Memories separado de otros proyectos.
15. Inspeccionar antes de modificar y no sobrescribir trabajo sin justificación.

Las decisiones técnicas generales que no estén aprobadas en Notion siguen siendo propuestas. La estructura React + Vite de esta primera entrega se utiliza para materializar la interfaz generada en MagicPath; no implica cerrar todas las decisiones arquitectónicas futuras.
