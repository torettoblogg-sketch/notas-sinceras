# CriticGaming Android — 0.3.0 (beta)
Aplicación híbrida: Activity y navegación nativas de Android, contenidos y cuentas del sitio en WebView HTTPS. No cambia la web pública. Versión 0.2.0: navegación con iconos y selección, cabecera compacta, compartir, adaptación visual exclusiva del WebView. Android 8 o posterior. El registro y el acceso por contraseña usan el sitio; la confirmación y recuperación por email pueden abrir el navegador y no se han probado en un dispositivo. 0.3.0 prepara FCM y añade un botón de notificaciones. Sin configuración Firebase no recibe push. No incluye modo offline ni publicación en Google Play.

## Compilación
Java 17, Gradle 8.11.1 y SDK Android 35. El workflow de la rama android-app genera una APK de depuración para pruebas. Para compilar localmente desde la raíz:
```sh
mkdir -p android/app/src/main/res/drawable-nodpi
cp favicon.webp android/app/src/main/res/drawable-nodpi/cg_logo.webp
cd android
gradle :app:assembleDebug
```
APK: android/app/build/outputs/apk/debug/app-debug.apk. No usar una firma de depuración para distribución definitiva. Antes de publicar: revisar requisitos vigentes de Google Play, privacidad, seguridad, accesibilidad, cuentas y pruebas reales.


## Activar notificaciones push
1. Crear un proyecto en https://console.firebase.google.com/ y registrar una app Android con package `com.criticgaming.app` (Analytics no es obligatorio).
2. Descargar `google-services.json` y colocarlo en `android/app/` para compilación local; en CI, configurar el secreto de repositorio `CG_FIREBASE_CONFIG` con el contenido JSON. No publicar claves de cuenta de servicio.
3. Compilar de nuevo, instalar, tocar la campana y elegir categorías. Autorizar avisos en Android.
4. Enviar mensajes FCM HTTP v1 **solo data**, desde un servidor autorizado, sin objeto notification. Ejemplo de cuerpo:
```json
{"message":{"topic":"cg_news","data":{"category":"cg_news","title":"CriticGaming","body":"Nueva noticia publicada"},"android":{"priority":"HIGH"}}}
```
Categorías: cg_news, cg_reviews, cg_previews, cg_contests. Las preferencias son opt-in. Al tocar un aviso se abre su sección. No usar topics para mensajes privados: son públicos y no autorizan acceso. Los avisos de prensa y de cuentas requieren autenticación y backend separados; el envío automático desde la web todavía no está conectado. Probar recepción en primer plano, segundo plano, permiso denegado y desactivación de categorías en dispositivo real.
