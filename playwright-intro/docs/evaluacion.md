# Evaluación individual · 45 minutos

Resolvé los ejercicios sin IA ni soluciones de ejemplo. Podés consultar la documentación oficial. Trabajá en una rama propia desde playwright-intro. Anotá el tiempo y las consultas.

## 1. TodoMVC · 4 puntos

Agregá un escenario en tests/ que cree dos tareas distintas, complete la segunda y recargue la página. Verificá que ambas conserven su texto y que solo la segunda siga completada. Usá el Page Object.

Un punto por preparación independiente, selección inequívoca, comprobaciones tras recarga y reutilización del Page Object.

## 2. API · 3 puntos

En un archivo nuevo de api/ con sufijo .api.ts, enviá JSON mal formado a POST /tasks. El contrato del simulador exige HTTP 400, cuerpo con error invalid_json y lista sin cambios. Un punto por cada comprobación.

## 3. Diagnóstico · 2 puntos

Provocá una aserción fallida en tu nueva prueba de interfaz. Registrá archivo, línea, esperado y obtenido (1 punto). Explicá la causa, corregila y repetí la ejecución (1 punto).

## 4. Entrega · 1 punto

Ejecutá npm run test:ci y anotá por suite los totales, duración y cualquier fallo. Indicá dónde encontrarías el reporte de un PR en GitHub. Mantené las trazas fuera de Git.

Entregá el diff y los resultados. Meta sugerida de práctica: 8/10. La puntuación requiere evidencia de ejecución. No forma parte de la certificación oficial.
