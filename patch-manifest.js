// Añade al AndroidManifest los permisos necesarios para avisos exactos con la app cerrada.
const fs = require('fs');
const f = 'android/app/src/main/AndroidManifest.xml';
if (!fs.existsSync(f)) { console.error('No existe ' + f + '. Ejecuta primero: npx cap add android'); process.exit(1); }
let x = fs.readFileSync(f, 'utf8');
const permisos = [
  '<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />',
  '<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />',
  '<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" android:maxSdkVersion="32" />',
  '<uses-permission android:name="android.permission.USE_EXACT_ALARM" />'
];
const nombre = p => p.match(/android:name="([^"]+)"/)[1];
const faltan = permisos.filter(p => !x.includes(nombre(p)));
if (!faltan.length) { console.log('Permisos ya presentes.'); process.exit(0); }
x = x.replace(/(\s*)<\/manifest>/, '\n    ' + faltan.join('\n    ') + '$1</manifest>');
fs.writeFileSync(f, x);
console.log('Permisos añadidos:\n - ' + faltan.map(nombre).join('\n - '));
