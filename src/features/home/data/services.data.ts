export interface HomeService {
  id: string
  number: string
  title: string
  description: string
  href: string
}

export const HOME_SERVICES: HomeService[] = [
  {
    id: 'maquila',
    number: '01',
    title: 'Maquila',
    description:
      'Producción de prendas con atención al corte, confección y consistencia para proyectos de diferentes escalas.',
    href: '/servicios/maquila',
  },
  {
    id: 'diseno',
    number: '02',
    title: 'Diseño',
    description:
      'Desarrollo visual aplicado a prendas y proyectos que necesitan construir una identidad clara y funcional.',
    href: '/servicios/diseno',
  },
  {
    id: 'estampado',
    number: '03',
    title: 'Estampado',
    description:
      'Aplicación gráfica para prendas, campañas, equipos, eventos y proyectos de personalización.',
    href: '/servicios/estampado',
  },
]