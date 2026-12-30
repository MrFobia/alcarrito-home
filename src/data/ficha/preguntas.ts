export type Pregunta = { id: string; pregunta: string; respuesta?: string }
export type DatosPreguntas = { total: number; preguntas: Pregunta[] }

/** Figma «Preguntas sobre este producto» (3328:1206). */
export const preguntas: Record<string, DatosPreguntas> = {
  camaraDV: {
    total: 12,
    preguntas: [
      { id: 'q1', pregunta: '¿La batería es recargable y cuánto dura grabando en HD?', respuesta: 'Sí. Se carga por USB-C y dura 2 h de grabación.' },
      { id: 'q2', pregunta: '¿Se pueden pasar las fotos y videos directo al celular?', respuesta: 'Sí, por Wi-Fi con la app para iOS y Android. También puedes conectarla por USB-C.' },
      { id: 'q3', pregunta: '¿El envío a Bogotá o Medellín llega el mismo día?', respuesta: 'No. A Bogotá llega en 2 días hábiles con Inter Rapidísimo. A Medellín el tiempo puede variar.' },
    ],
  },
}
