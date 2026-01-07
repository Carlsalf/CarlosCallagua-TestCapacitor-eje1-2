# TestCapacitor – Ejercicios 1 y 2

Aplicación desarrollada con Ionic + Angular + Capacitor para comprobar el funcionamiento básico de Capacitor y algunos de sus plugins en Android.

 Ejercicio 1 – Capacitor
Se muestra información general de la plataforma:
- Platform name
- Native platform
- Camera available

 Ejercicio 2 – Device y Battery
Se obtiene información del dispositivo mediante el plugin Device:
- Nombre del dispositivo
- Sistema operativo
- Versión del sistema
- Fabricante
- Dispositivo virtual
- UUID

Y el estado de la batería:
- Nivel de batería
- Estado de carga

 Requisitos
- Node.js
- Ionic / Angular
- Android Studio (emulador o dispositivo físico)

 Ejecución
- bash
npm install
npm run build
npx cap sync android
npx cap open android
