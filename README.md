# Mi App Integral 2027 — guía de instalación en Android

La app (carpeta `www/`) es la misma en los dos modos. La diferencia está en los avisos:

| Modo | Avisos con la app **cerrada** | Cómo |
|---|---|---|
| **APK Android** (recomendado) | Sí, a la hora exacta | Capacitor + Local Notifications (AlarmManager) |
| PWA en el navegador | No garantizado | Solo salen con la app abierta o al abrirla |

Una web estática no puede programar avisos a una hora exacta con la app cerrada. Por eso el recordatorio de las 7 pm necesita el APK.

## 1. Requisitos (una sola vez)
- Node.js LTS: https://nodejs.org
- Android Studio (incluye el SDK y el JDK): https://developer.android.com/studio

## 2. Crear el APK
En una terminal, dentro de esta carpeta (donde está `package.json`):

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/local-notifications
npm run android:init
npm run abrir
```

`android:init` crea el proyecto Android, añade los permisos de alarmas exactas y notificaciones, y copia `www/`. `abrir` lo abre en Android Studio.

En Android Studio, espera a que termine el "Gradle sync" y elige **Build ▸ Build Bundle(s) / APK(s) ▸ Build APK(s)**. Pasa el `.apk` al teléfono, ábrelo y permite "instalar apps desconocidas". También puedes conectar el teléfono por USB (con depuración USB) y pulsar ▶ Run.

### Ícono de la app (opcional)
```bash
npx @capacitor/assets generate --android
```
Usa `assets/icon-only.png`. Si falla, en Android Studio usa **File ▸ New ▸ Image Asset**.

## 3. Primer uso y prueba
1. Al abrir la app pide permiso de notificaciones: acepta.
2. Toca **🔔 Avisos** ▸ **🧪 Probar en 10 segundos**, cierra la app y espera. Debe llegar la notificación.
3. En **🔔 Avisos**, el cuadro de estado debe decir "App Android", permiso `granted` y alarmas exactas `granted`. Si dice `denied`, toca **⏰ Permitir alarmas exactas**.
4. Agenda una cita en Economía y mira que "Programados" suba.

## 4. Horarios por defecto (editables en 🔔 Avisos)
| Módulo | Aviso |
|---|---|
| 💰 Economía (pagos/citas) | Víspera 7:00 pm · mismo día 7:00 am |
| 🎓 Universidad (evaluaciones) | Víspera 8:00 pm · mismo día 6:30 am |
| 💪 Salud (entrenamiento) | Lun-Mié-Vie 5:30 pm |

Las horas son distintas a propósito: Android limita los avisos "en reposo" a uno cada ~9 minutos por app, y dos avisos a la misma hora podrían retrasarse.

## 5. Si los avisos no llegan (batería)
Algunos fabricantes (Xiaomi, Samsung, Huawei, Oppo…) matan procesos en segundo plano. Ajustes ▸ Apps ▸ Mi App Integral ▸ Batería ▸ **Sin restricciones**, y activa "Inicio automático" si existe.

## 6. Datos
Se guardan en el teléfono (localStorage del WebView) y sobreviven a cerrar la app y a reiniciar. Se borran al desinstalar o al "Borrar datos". Antes de eso usa **🔔 Avisos ▸ 💾 Copiar respaldo** y guárdalo en una nota; se restaura pegándolo en el mismo cuadro.

## 7. Actualizar la app después de editar `www/`
```bash
npm run sync
```
y vuelve a compilar el APK desde Android Studio.

## 8. Modo PWA (sin APK)
Sube `www/` a un hosting HTTPS (GitHub Pages, Netlify), abre la URL en Chrome Android ▸ ⋮ ▸ **Instalar aplicación**. Funciona sin conexión y guarda datos, pero los avisos solo salen con la app abierta o al abrirla.

## 9. Sin instalar nada: compilar el APK en GitHub (gratis)
1. Crea una cuenta en github.com y un repositorio **privado** nuevo.
2. **Add file ▸ Upload files** y arrastra TODO el contenido de esta carpeta (incluida la carpeta oculta `.github`). Pulsa **Commit changes**.
3. Pestaña **Actions ▸ Compilar APK ▸ Run workflow**. Tarda unos 5-10 minutos.
4. Entra a la ejecución terminada, baja a **Artifacts** y descarga `app-integral-2027-apk` (un zip con `app-debug.apk`).
5. Pasa el APK al teléfono e instálalo (permite "instalar apps desconocidas").
Si la compilación falla, abre el paso en rojo y pega el error.

## 9. Sin Android Studio: compilar el APK en la nube (GitHub Actions)
1. Crea una cuenta en github.com y un repositorio nuevo (público) llamado, por ejemplo, `app-integral-2027`.
2. Sube **el contenido** de esta carpeta (`www`, `assets`, `package.json`, `capacitor.config.json`, `patch-manifest.js`, `README.md`) con **Add file ▸ Upload files**.
3. Crea el archivo `.github/workflows/build-apk.yml` con **Add file ▸ Create new file** (escribe la ruta completa en el nombre) y pega el contenido del que viene en esta carpeta. Las carpetas que empiezan con punto a veces no se suben arrastrando, por eso se crea a mano.
4. Entra a la pestaña **Actions ▸ Build APK ▸ Run workflow**. Tarda unos 5-10 minutos.
5. Al terminar, abre la ejecución y descarga **app-integral-2027-apk** (viene en un .zip con el `app-debug.apk` dentro). Pásalo al teléfono e instálalo.

Cada vez que cambies algo en `www/`, sube el cambio y vuelve a correr el workflow.
