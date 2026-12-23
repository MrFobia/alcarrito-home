/** Festivos colombianos de fecha fija (mes-día) en los que no se entrega; los trasladables no se incluyen. */
const FESTIVOS = new Set(['1-1', '5-1', '7-20', '8-7', '12-8', '12-25'])
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
const MESES = ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sept.', 'oct.', 'nov.', 'dic.']

/** Promesa de entrega a partir de hoy, contando `dias` hábiles: «Llega el lunes 28 de dic. a Bogotá». */
export function llegaEn(dias: number, desde = new Date()) {
  const f = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate())
  while (dias > 0) {
    f.setDate(f.getDate() + 1)
    const habil = f.getDay() !== 0 && f.getDay() !== 6 && !FESTIVOS.has(`${f.getMonth() + 1}-${f.getDate()}`)
    if (habil) dias--
  }
  return `Llega el ${DIAS[f.getDay()]} ${f.getDate()} de ${MESES[f.getMonth()]} a Bogotá`
}
