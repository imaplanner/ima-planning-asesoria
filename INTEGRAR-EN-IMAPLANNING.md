# Integrar el aviso de privacidad en imaplanning.com

## Opción 1: enlace directo
Después de desplegar esta aplicación en un hosting con HTTPS, publica el archivo `public/privacidad.html` en la ruta `/privacidad.html` del subdominio o dominio elegido. Agrega en tu sitio un enlace visible al aviso.

## Opción 2: ventana emergente
El archivo `EMBED-IMA-PRIVACIDAD.html` contiene un ejemplo de modal con iframe. Sustituye `https://TU-DOMINIO-PUBLICADO` por la URL HTTPS real donde esté alojado el aviso y pega el bloque en el lugar que permita tu administrador web.

## Importante
El repositorio de GitHub por sí solo no publica el sitio. Hace falta configurar un servicio de hosting o GitHub Pages y verificar dominio, HTTPS y rutas. No activar captura de datos reales: esta versión solo procesa las respuestas en el navegador y no registra de forma centralizada los consentimientos. Antes de publicación definitiva, validar el aviso con asesoría jurídica y confirmar proveedores, transferencias, medidas de seguridad y flujos reales.