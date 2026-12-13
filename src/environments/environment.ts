import { Capacitor } from '@capacitor/core';

export const environment = {
  production: true,
  apiUrl: Capacitor.isNativePlatform()
    ? 'https://backend-production-42f6.up.railway.app/api'
    : '/api',
  googleMapsApiKey: '', // Configurar con clave de Google Maps en producción
  paypalClientId: '', // Configurar con Client ID de PayPal en producción
};
