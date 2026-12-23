# Diagnóstico de dos fallos inducidos

Se usó una copia de la suite de ejemplo para aislar los fallos. Ambos casos originales pasaron en Chromium sin reintentos.

| Síntoma | Evidencia | Corrección |
| --- | --- | --- |
| toHaveText agotó 10 segundos | Se escribió buy some cheese y se esperaba feed the cat | Comparar con el primer dato que se ingresó |
| dblclick produjo strict mode violation | Inspector resaltó tres filas con el mismo test ID | Elegir la segunda fila con nth(1) cuando el orden forma parte del escenario |

Si el orden puede cambiar, identificar la fila por el nombre único de la tarea. Un timeout mayor no resuelve la ambigüedad.

Para revisar el caso corregido paso a paso:

```sh
npm run test:debug -- tests-examples/ -g "should hide other controls when editing"
```

Usar Step over y Pick Locator para comprobar las coincidencias. En un fallo, revisar Errors y Source en la traza del reporte HTML.
