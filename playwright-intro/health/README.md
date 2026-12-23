# Agenda de consultas · caso de QA

**Riesgo** — Dos solicitudes para el mismo turno podrían confirmar reservas incompatibles. El criterio de aceptación de esta demo es que una sola quede activa y que el segundo intento no cambie el titular.

La [API de prueba](agenda.cjs) escucha solo en loopback. Usa SQLite en memoria y dos turnos ficticios de una misma agenda (A y B). Solo admite códigos como `DEMO-001`. Cada test arranca con una base nueva. Son reglas elegidas para practicar, sin integración clínica ni datos reales.

## Cobertura y trazabilidad

| ID | Acción | Resultado que verifica [Playwright](agenda.health.ts) |
| --- | --- | --- |
| SAL-01 | Reservar A y repetir con otro titular | 201, luego 409. GET conserva la reserva original y solo B queda libre |
| SAL-02 | Enviar ambos POST en paralelo | Un 201 y un 409 en cualquier orden. GET coincide con el ganador |
| SAL-03 | Cancelar dos veces y reasignar | Se libera A. Quedan una fila cancelada y una activa con otro titular |
| SAL-04 | Enviar turno Z | 422 e historial vacío |
| SAL-05 | Enviar titular en blanco | 422 e historial vacío |
| SAL-06 | Cancelar un ID inexistente | 404 y la otra reserva sigue intacta |

[Control de duplicados](control.sql) se ejecuta al terminar cada escenario. Debe devolver cero filas. [Disponibilidad](disponibilidad.sql) usa un LEFT JOIN para incluir los turnos sin reservas. Si se filtrara por estado en WHERE se podrían perder los turnos vacíos.

El índice único parcial protege el turno activo y permite conservar cancelaciones. SAL-02 comprueba el comportamiento HTTP de un proceso local con SQLite síncrono. Quedan fuera de alcance las pruebas de carga, múltiples réplicas y autenticación.

## Reproducir con Node.js 24

Desde `playwright-intro`, después de `npm ci`:

```sh
npm run test:health
npx playwright show-report playwright-report/health
```

## Recorrido manual y Postman

1. Ejecutá `npm run demo:health`. Abrí http://127.0.0.1:3178/bookings y comprobá que el historial empiece vacío.
2. Importá la [colección](agenda.postman_collection.json) en Postman y ejecutá la carpeta completa en orden. La colección guarda los identificadores devueltos y libera el turno al finalizar.
3. Volvé a consultar el historial. Deben quedar dos reservas canceladas con distintos titulares. Detené el servidor con Ctrl+C para borrar los datos.

Con el servidor iniciado, también podés ejecutar la colección en otra terminal desde `playwright-intro`:

```sh
npx --yes newman@6 run health/agenda.postman_collection.json
```

## Evidencia local · 23 de diciembre de 2026

| Herramienta | Resultado observado | Entorno |
| --- | --- | --- |
| Playwright | 6 de 6 casos aprobados, sin reintentos | Windows, Node.js 24.12.0 |
| Newman 6 | 6 solicitudes, 12 aserciones, 0 fallos | Misma API en un puerto local efímero |

[GitHub Actions](https://github.com/YoMinetti/automation-training/actions/workflows/playwright.yml) ejecuta los casos de Playwright en Linux. En cada ejecución, descargá el artefacto `reporte-health` y abrí `health/index.html` después de extraerlo. Los reportes se conservan siete días. Newman se ejecutó por separado.

**Qué investigaría ante un fallo** — Si el segundo POST devuelve 409 pero cambia el titular, guardaría las dos respuestas, el GET posterior y las filas de la base. Es una hipótesis de defecto para orientar el diagnóstico, no un fallo observado.
