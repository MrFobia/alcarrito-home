export type Pregunta = { id: string; pregunta: string; respuesta?: string }
export type DatosPreguntas = { total: number; preguntas: Pregunta[] }

/** Figma «Preguntas sobre este producto» (3328:1206). */
export const preguntas: Record<string, DatosPreguntas> = {
  camaraDV: {
    total: 12,
    preguntas: [
      { id: 'q1', pregunta: '¿La batería es recargable y cuánto dura grabando en HD?', respuesta: 'Sí, incluye batería de litio recargable USB-C con hasta 90 minutos de grabación continua (2 baterías en el Kit completo).' },
      { id: 'q2', pregunta: '¿Se pueden pasar las fotos y videos directo al celular?', respuesta: 'Sí, cuenta con Wi-Fi integrado para transferir archivos sin cables o mediante lector SD incluido.' },
      { id: 'q3', pregunta: '¿El envío a Bogotá o Medellín llega el mismo día?', respuesta: 'Sí, comprando antes de las 2:00 p. m. recibes envío el mismo día con seguimiento en tiempo real.' },
    ],
  },
}
