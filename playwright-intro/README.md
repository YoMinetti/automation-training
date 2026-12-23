# Guía de ejecución

El proyecto usa Node.js 24. Ejecutá los comandos desde playwright-intro después de npm ci. Instalá los navegadores con npx playwright install chromium firefox webkit.

| Comando | Alcance |
| --- | --- |
| npm run test:health | [Agenda de consultas](health/README.md) con seis pruebas HTTP y SQLite |
| npm run demo:health | Servidor local para la colección Postman |
| npm run test:api | Cuatro casos HTTP con servidores efímeros en loopback |
| npm run test:ui | Seis casos en tests/ con Chromium sin reintentos |
| npm run test:ci | UI, API y agenda en secuencia. Si falla una suite local, se detiene el comando. En Actions son trabajos independientes |
| npm run test:smoke | Selección @smoke de TodoMVC |
| npm run test:regression | Grupo @regression |
| npm run test:smoke:shard1 y npm run test:smoke:shard2 | Dos particiones de smoke |
| npm test | Suite general y ejemplos en los cuatro proyectos de navegador |
| npm run report | Último reporte general de navegador |
| npx playwright show-report playwright-report/api | Reporte de API después de test:api |

## Configuración

BASE_URL usa https://demo.playwright.dev por defecto. Para cambiarla, copiá .env.example a .env. No compartas claves ni subas reportes. La [API simulada](api/fixture.ts) implementa un contrato didáctico en memoria independiente de TodoMVC. Cada prueba recibe un puerto y datos propios. Probá cambiar la expectativa de un estado HTTP, observá el error y restaurala.

Los scripts visuales usan la sintaxis de Windows. Ejecutá npm run test:visual:local en Windows para comparar con la referencia y npm run test:visual:local:v2 para detectar el cambio intencional. La integración opcional de Applitools Eyes requiere una APPLITOOLS_API_KEY válida y queda fuera de CI. La práctica local usa capturas de Playwright.

## Material de partida

Práctica basada en [Introduction to Playwright](https://testautomationu.applitools.com/playwright-intro/) de Renata Andrade y su [repositorio](https://github.com/raptatinha/tau-introduction-to-playwright). La suite tests-examples adapta el ejemplo TodoMVC de Playwright con etiquetas de selección. Las prácticas de API y el flujo de CI amplían el curso.
