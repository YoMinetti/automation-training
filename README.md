# QA Automation · Playwright + TypeScript

**Yonny Minetti** · [Certificado de Test Automation University](https://testautomationu.applitools.com/certificate/?id=3ddaf052)

[![Playwright en main](https://github.com/YoMinetti/automation-training/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/YoMinetti/automation-training/actions/workflows/playwright.yml?query=branch%3Amain)

## Caso destacado · evitar una doble reserva

¿Qué pasa cuando dos personas piden la misma consulta? En una agenda simulada envío dos solicitudes en paralelo, identifico cuál se confirmó y verifico que quede una sola reserva activa. Después pruebo que cancelar libere el turno sin perder el historial.

[Casos y evidencias](playwright-intro/health/README.md) · [Automatización](playwright-intro/health/agenda.health.ts) · [SQL](playwright-intro/health/control.sql) · [Postman](playwright-intro/health/agenda.postman_collection.json)

## Cobertura

16 pruebas de Playwright en CI. Seis de agenda con SQLite, seis de interfaz en Chromium y cuatro de API de tareas. La colección Postman se puede ejecutar aparte con Newman.

| Área | Caso destacado | Código |
| --- | --- | --- |
| Interfaz | Crear una tarea y comprobar que cambia de estado al completarla | [Escenarios](playwright-intro/tests/todo.spec.ts) · [Page Object](playwright-intro/pages/todo-page.ts) |
| API local | Crear y consultar una tarea, validar errores y ausencia de efectos secundarios | [Pruebas HTTP](playwright-intro/api/tasks.api.ts) |
| Diagnóstico | Distinguir una expectativa equivocada de un selector ambiguo | [Dos incidentes reproducidos](playwright-intro/docs/diagnostico.md) |
| Regresión visual | Comparar un inicio de sesión con su referencia en Windows | [ACME](playwright-intro/visual/login.local.ts) |

## Ejecución rápida

Con Node.js 24 desde la raíz del repositorio:

```sh
cd playwright-intro
npm ci
npm run test:health
npm run test:api
npx playwright install chromium
npm run test:ci
```

La API se ejecuta localmente. Las pruebas de interfaz necesitan acceso a Playwright y TodoMVC. El flujo de [GitHub Actions](.github/workflows/playwright.yml) separa las tres suites y entrega reportes HTML por siete días en cada PR hacia main y cada actualización de main. También admite ejecución manual una vez incorporado a la rama principal. No hay despliegue a producción.

[Guía de ejecución](playwright-intro/README.md) · [Evaluación práctica](playwright-intro/docs/evaluacion.md)
