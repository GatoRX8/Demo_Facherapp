# Instrucciones de Instalación - Ace Ride

## Requisitos Previos

- Node.js (v14 o superior)
- npm o yarn
- Expo CLI
- Dispositivo móvil con Expo Go o emulador

## Instalación

### 1. Instalar dependencias

```bash
npm install
```

### 2. Ejecutar la aplicación

```bash
# Iniciar el servidor de desarrollo
npm start

# O específicamente para Android
npm run android

# O específicamente para iOS
npm run ios
```

### 3. Probar en dispositivo físico

1. Instala la app "Expo Go" en tu dispositivo móvil
2. Escanea el código QR que aparece en la terminal
3. La app se cargará automáticamente en tu dispositivo

## Estructura del Proyecto

```
ace-ride/
├── src/
│   ├── screens/          # Pantallas de la aplicación
│   ├── components/       # Componentes reutilizables
│   ├── navigation/       # Configuración de navegación
│   ├── services/         # Servicios y APIs
│   └── utils/            # Utilidades
├── documentacion/        # Manual y documentación
├── capturas_pantalla/    # Screenshots de la app
├── App.js               # Componente principal
├── package.json         # Dependencias
└── README.md           # Documentación principal
```

## Configuración

### Permisos necesarios

La app requiere los siguientes permisos:

- **Ubicación (GPS)**: Para el mapa y ubicación de emergencias
- **Notificaciones**: Para alertas de eventos y emergencias
- **Cámara**: Opcional, para fotos de perfil

### Configurar Firebase (opcional)

Si deseas usar backend en Firebase:

1. Crea un proyecto en Firebase Console
2. Descarga el archivo de configuración
3. Coloca el archivo en `src/config/firebase.js`

## Desarrollo

### Agregar nuevas pantallas

1. Crea el archivo en `src/screens/`
2. Agrégalo a la navegación en `App.js`
3. Actualiza el README si es necesario

### Estilos

Los estilos están definidos en cada componente usando `StyleSheet.create()`. El color principal es `#FF6B35`.

## Testing

```bash
# Ejecutar tests (si están configurados)
npm test
```

## Build para Producción

```bash
# Android
expo build:android

# iOS
expo build:ios
```

## Documentación Adicional

- **Manual de Usuario**: `documentacion/manual_usuario.md`
- **Video Demo**: `documentacion/demo_video.md`
- **README Principal**: `README.md`

## Solución de Problemas

### Error: "Cannot find module"
```bash
rm -rf node_modules
npm install
```

### La app no inicia
- Verifica que todas las dependencias estén instaladas
- Asegúrate de que el puerto 19000 esté disponible
- Reinicia el servidor de Expo

### Error en el mapa
- Verifica que las variables de entorno estén configuradas
- Comprueba los permisos de ubicación

## Contacto

Para más información, consulta el README.md principal.
