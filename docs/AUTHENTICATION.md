# Autenticación — Memories

**Estado:** primera implementación de interfaz y capa cliente preparada. La integración real depende de configurar el proyecto Supabase y los proveedores OAuth.

## Incluido

- Inicio de sesión por correo y contraseña.
- Registro con nombre, correo, contraseña y confirmación.
- Cierre de sesión y persistencia de sesión mediante Supabase Auth.
- Recuperación de contraseña por correo.
- OAuth con Google, Facebook y GitHub.
- Mensajes de error, éxito, carga y validación.
- Diseño mobile-first con la paleta aprobada en Notion.

## Configuración local

1. Instala Node.js 20.19+ o 22.12+.
2. Ejecuta `npm install`.
3. Copia `.env.example` a `.env.local`.
4. En Supabase, copia Project URL y la publishable/anon key al archivo local:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Configura `VITE_APP_URL` con la URL de desarrollo o producción.
6. Ejecuta `npm run dev`.

La clave publishable/anon está diseñada para uso en el cliente y no sustituye RLS. Nunca incluyas service_role keys ni secretos OAuth en variables `VITE_*`.

## Configuración de Supabase Auth

En Authentication:
- Habilita Email.
- Configura confirmación de correo según el flujo de lanzamiento.
- Añade las URLs locales y de producción a Redirect URLs.
- Habilita Google, Facebook y GitHub y añade sus credenciales en Supabase.
- Usa el callback/redirect URI que muestra el panel de Supabase en cada consola OAuth.

## Límites conocidos

- El formulario de recuperación solicita el email y dispara el correo. Falta implementar la pantalla de cambio de contraseña posterior al retorno del enlace.
- Después del login se muestra una pantalla temporal de sesión activa; el dashboard todavía no está dentro de este alcance.
- Sin variables Supabase, el formulario no simula una autenticación: muestra una advertencia de configuración.
- No se ha ejecutado un build en este entorno; debe verificarse con `npm install`, `npm run typecheck` y `npm run build`.

## Seguridad

- Solo se usa la clave pública del cliente Supabase.
- La service_role key y credenciales privadas nunca deben entrar al frontend.
- Las tablas futuras deben protegerse con RLS y políticas por usuario.
- OAuth requiere credenciales configuradas en el panel Supabase y en las consolas de cada proveedor.
