# Activar las reseñas de comunidad
La rama mantiene el mecanismo anterior mientras community-config.js esté vacío. No fusionar hasta completar el siguiente checklist.

1. Crear un proyecto Supabase en región UE. En SQL Editor ejecutar supabase/community.sql una sola vez (migración transaccional).
2. Authentication > URL Configuration: establecer Site URL https://criticgaming.com/ y permitir la URL exacta de retorno https://criticgaming.com/ (y www solo si se usa). Mantener plantilla de Magic Link predeterminada. Configurar SMTP propio para usuarios públicos y límites de envío/CAPTCHA antes de abrir el registro. No habilitar usuarios anónimos.
3. En community-config.js introducir URL del proyecto y clave PUBLICABLE (sb_publishable_... o anon legacy). Nunca publicar service_role, claves secretas o contraseñas. Para Google, configurar el proveedor OAuth y sus credenciales en el panel de Supabase y solo entonces poner googleEnabled: true.
4. Redactar y enlazar aviso de privacidad y condiciones de uso de CriticGaming: responsable, email, fines, base jurídica, conservación, proveedor y derechos; revisar requisitos para menores y contenido de usuarios. Preparar eliminación de cuentas desde Authentication > Users (las reseñas se borran en cascada).
5. Probar con dos cuentas de prueba y una ventana privada: registro por email, login, logout, reseña 0–10, límite de longitud, edición, borrado, una por juego, aislamiento de reseñas pendientes, imposibilidad de modificar status/user_id desde cliente y bloqueo de usuarios. Aprobar una reseña y comprobar la media en otra sesión; editarla y verificar que vuelve a pending. Probar ES/EN, móvil, escritorio y las fichas antiguas. Google requiere prueba independiente si se habilita.
6. Tras comprobar el funcionamiento, integrar la rama en main y verificar GitHub Pages. Se puede desactivar vaciando la configuración pública; no elimina datos en Supabase.

## Moderación inicial
En Supabase Table Editor, cg_reviews contiene status pending/approved/rejected. Revisar y modificar status manualmente como administrador. Para bloquear una cuenta, añadir su user_id a cg_blocked_users; rechazar sus reseñas existentes si procede. No conceder acceso al dashboard a lectores. Los lectores ven solo aprobadas y sus propias reseñas. No se almacenan correos en cg_reviews. No hay un panel administrativo personalizado todavía.

## Alcance
Interfaz bilingüe, login por enlace de correo, OAuth Google opcional, perfil privado con reseñas propias, edición y borrado, nota media separada, últimas 50 reseñas aprobadas por juego, revisión editorial previa y conservación de las reseñas históricas por separado. Sin migración automática de reseñas GitHub. El ranking editorial mantiene sus notas. Pendiente paginación completa, perfiles públicos, moderación personalizada y prueba integral con proyecto real.
