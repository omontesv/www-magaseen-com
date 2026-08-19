export interface HomeMarket {
  id: string
  number: string
  title: string
  description: string
}

export const HOME_MARKETS: HomeMarket[] = [
  {
    id: 'merchandising',
    number: '01',
    title: 'Merchandising',
    description:
      'Prendas desarrolladas para conciertos, festivales, artistas, comunidades y proyectos culturales.',
  },
  {
    id: 'industrial',
    number: '02',
    title: 'Industriales',
    description:
      'Soluciones textiles para equipos de trabajo, producción, seguridad y operaciones que requieren consistencia.',
  },
  {
    id: 'publicitario',
    number: '03',
    title: 'Publicitarios',
    description:
      'Producción para agencias, campañas, activaciones, promociones y proyectos de comunicación.',
  },
  {
    id: 'arte-cultura',
    number: '04',
    title: 'Arte y cultura',
    description:
      'Prendas para eventos, sellos, artistas, colectivos y propuestas que buscan convertir una idea en objeto.',
  },
]