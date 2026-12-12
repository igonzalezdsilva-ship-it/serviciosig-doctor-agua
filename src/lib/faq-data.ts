export interface NormativeFaqItem {
  id: string;
  question: string;
  answer: string;
  normativeTag: string;
}

export const NORMATIVE_FAQS: NormativeFaqItem[] = [
  {
    id: "frecuencia-lavado-tanques-bogota",
    question:
      "¿Cada cuánto es obligatorio lavar y desinfectar los tanques de agua potable en Bogotá?",
    answer:
      "En Bogotá es obligatorio lavar y desinfectar los tanques de almacenamiento de agua potable mínimo cada seis (6) meses, es decir, dos veces al año. Esta periodicidad está establecida por el Decreto 1575 de 2007 y la Resolución 2190 de 1991 para propiedad horizontal, edificios, colegios, hospitales, hoteles y establecimientos abiertos al público, con el fin de prevenir sedimentos, biopelícula bacteriana y pérdida de cloro residual.",
    normativeTag: "Decreto 1575 de 2007 · Res. 2190 de 1991",
  },
  {
    id: "verificar-concepto-sanitario-favorable",
    question:
      "¿Cómo verificar si una empresa de lavado de tanques cuenta con Concepto Sanitario Favorable en Bogotá?",
    answer:
      "Toda empresa autorizada para ejecutar lavado y desinfección de tanques en Bogotá debe presentar su Acta de Concepto Sanitario Favorable vigente expedida por la Secretaría Distrital de Salud de Bogotá. Servicios IG SAS - Doctor Agua cuenta con el Concepto Sanitario Favorable Acta SQ07C-006270, emitido el 12 de mayo de 2026, y respalda cada servicio con un certificado verificable en línea mediante código QR en serviciosig.co/validar.",
    normativeTag: "Acta SQ07C-006270 · Validación QR",
  },
  {
    id: "mantenimiento-preventivo-motobombas-hidroneumaticos",
    question:
      "¿Qué incluye el mantenimiento preventivo de motobombas y sistemas hidroneumáticos en edificios y conjuntos?",
    answer:
      "El mantenimiento preventivo de sistemas hidroneumáticos y motobombas incluye la inspección y calibración de presión de trabajo, revisión de sellos mecánicos y rodamientos, diagnóstico de tableros de control y alternancia eléctrica, verificación de precarga y membranas en tanques hidroacumuladores, prueba de válvulas de retención y detección temprana de fugas. Esto asegura presión constante, protege los equipos y evita suspensiones imprevistas del suministro.",
    normativeTag: "Sistemas Hidroneumáticos · Cuartos de Bombas",
  },
  {
    id: "documentos-secretaria-salud-lavado-tanques",
    question:
      "¿Qué documentos exige la Secretaría de Salud tras el lavado de tanques en colegios, hospitales y propiedad horizontal?",
    answer:
      "Durante una visita de inspección sanitaria, la Secretaría Distrital de Salud solicita tres soportes fundamentales: 1) El certificado oficial de lavado y desinfección con fecha de ejecución, capacidad del tanque, próximo lavado obligatorio a 6 meses y parámetro de cloro residual medido; 2) Copia del Concepto Sanitario Favorable vigente de la empresa ejecutora (Acta SQ07C-006270 en el caso de Servicios IG SAS - Doctor Agua); y 3) El informe técnico fotográfico antes y después de la intervención, junto con los certificados de trabajo seguro en alturas y espacios confinados del personal.",
    normativeTag: "Inspección Sanitaria · Soportes Oficiales",
  },
];
