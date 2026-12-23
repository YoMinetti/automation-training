-- La consulta debe devolver cero filas incluso después de dos solicitudes simultáneas.
SELECT slot, COUNT(*) AS activas
FROM bookings
WHERE status = 'active'
GROUP BY slot
HAVING COUNT(*) > 1;
