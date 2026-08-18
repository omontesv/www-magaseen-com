import { Container } from '@/components/ui'

export function Home() {
  return (
    <Container>
      <div
        style={{
          minHeight: '70vh',
          display: 'grid',
          placeItems: 'center',
          textAlign: 'center',
        }}
      >
        <div>
          <h1>MAGASEEN</h1>

          <p>
            Store Shell funcionando
            correctamente.
          </p>
        </div>
      </div>
    </Container>
  )
}