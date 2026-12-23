-- Incluye turnos sin historial. Una cancelación libera el turno.
SELECT s.id, s.starts_at
FROM slots s
LEFT JOIN bookings b ON b.slot = s.id AND b.status = 'active'
WHERE b.id IS NULL
ORDER BY s.starts_at;
