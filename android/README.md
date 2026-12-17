# CriticGaming Android — 0.2.0 (beta)
Aplicación híbrida: Activity y navegación nativas de Android, contenidos y cuentas del sitio en WebView HTTPS. No cambia la web pública. Versión 0.2.0: navegación con iconos y selección, cabecera compacta, compartir, adaptación visual exclusiva del WebView. Android 8 o posterior. El registro y el acceso por contraseña usan el sitio; la confirmación y recuperación por email pueden abrir el navegador y no se han probado en un dispositivo. No incluye notificaciones push, modo offline ni publicación en Google Play.

## Compilación
Java 17, Gradle 8.11.1 y SDK Android 35. El workflow de la rama android-app genera una APK de depuración para pruebas. Para compilar localmente desde la raíz:
```sh
mkdir -p android/app/src/main/res/drawable-nodpi
cp favicon.webp android/app/src/main/res/drawable-nodpi/cg_logo.webp
cd android
gradle :app:assembleDebug
```
APK: android/app/build/outputs/apk/debug/app-debug.apk. No usar una firma de depuración para distribución definitiva. Antes de publicar: revisar requisitos vigentes de Google Play, privacidad, seguridad, accesibilidad, cuentas y pruebas reales.
