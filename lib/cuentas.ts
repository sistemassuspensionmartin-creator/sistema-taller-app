// Agrega a cada movimiento de una cuenta cuánto se debía antes y cuánto quedó después.
// Parte de la deuda actual (la que guarda la base) y va hacia atrás, así funciona
// también con los movimientos viejos y se corrige solo si se elimina alguno.
// Los movimientos tienen que venir completos y del más nuevo al más viejo.
const aCentavos = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100

export function conSaldos<T extends { tipo: string; monto: number | string }>(
  movimientos: T[],
  saldoActual: number,
  tiposQueSuman: string[]
): (T & { debia: number; quedo: number })[] {
  let quedo = aCentavos(Number(saldoActual || 0))
  return movimientos.map(mov => {
    const monto = Number(mov.monto || 0)
    const debia = aCentavos(tiposQueSuman.includes(mov.tipo) ? quedo - monto : quedo + monto)
    const fila = { ...mov, debia, quedo }
    quedo = debia
    return fila
  })
}
