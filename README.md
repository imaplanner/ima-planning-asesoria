# IMA Planning AI | Diagnóstico Patrimonial Inicial

Prototipo web de IMA Planning construido con React y Vite.

## Alcance de esta versión
- Diagnóstico inicial organizado en tres pilares: Fondo de Emergencias, Protección y Retiro.
- Aviso de privacidad previo al formulario.
- Consentimiento separado para datos financieros y patrimoniales y para comunicaciones opcionales.
- Aviso integral disponible en `public/privacidad.html`.
- Exportación local de respuestas en archivo de texto.

## Desarrollo local
Requiere Node.js 20.19+ o 22.12+.

```bash
npm install
npm run dev
```

Para compilar:

```bash
npm run build
```

## Límites importantes
Esta versión no transmite ni almacena respuestas en un servidor. El consentimiento queda únicamente en el estado del navegador y en el resumen descargado, por lo que no constituye un registro centralizado ni evidencia probatoria. No usar para captar datos reales ni conectar CRM, analítica o servicios externos hasta implementar backend, controles de seguridad, registro de consentimientos y revisión jurídica del aviso.

## Principios IMA
- Diagnosticar antes de recomendar.
- Priorizar el beneficio del cliente y la estabilidad de su unidad patrimonial.
- Considerar tiempo y liquidez como elementos centrales.
- Mantener tres pilares: Fondo de Emergencias, Protección y Retiro.
- Los proyectos de crecimiento son objetivos complementarios, no un cuarto pilar.