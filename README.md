# QA Automation · Playwright + TypeScript

**Yonny Minetti** · [Certificado de Test Automation University](https://testautomationu.applitools.com/certificate/?id=3ddaf052)

Este portfolio muestra cómo verifico flujos de usuario, pruebo un contrato HTTP y diagnostico fallos. La suite principal tiene seis casos de interfaz y cuatro de API.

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
npm run test:api
npx playwright install chromium
npm run test:ci
```

La API se ejecuta localmente. Las pruebas de interfaz necesitan acceso a Playwright y TodoMVC. El flujo de [GitHub Actions](.github/workflows/playwright.yml) separa ambas suites y entrega reportes HTML por siete días en cada PR hacia main y cada actualización de main. También admite ejecución manual una vez incorporado a la rama principal. No hay despliegue a producción.

[Guía de ejecución](playwright-intro/README.md) · [Evaluación práctica](playwright-intro/docs/evaluacion.md)
