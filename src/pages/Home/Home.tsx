import { useState } from 'react'

import {
  Button,
  Container,
  Drawer,
  Modal,
} from '@/components/ui'

export function Home() {
  const [
    isModalOpen,
    setIsModalOpen,
  ] = useState(false)

  const [
    isDrawerOpen,
    setIsDrawerOpen,
  ] = useState(false)

  return (
    <main
      style={{
        paddingBlock: '64px',
      }}
    >
      <Container>
        <h1>
          MAGASEEN Overlay System
        </h1>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px',
            marginTop: '32px',
          }}
        >
          <Button
            onClick={() =>
              setIsModalOpen(true)
            }
          >
            Abrir modal
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              setIsDrawerOpen(true)
            }
          >
            Abrir drawer
          </Button>
        </div>

        <Modal
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          title="Confirmar acción"
          description="Prueba del sistema de modal de MAGASEEN."
          footer={
            <>
              <Button
                variant="ghost"
                onClick={() =>
                  setIsModalOpen(false)
                }
              >
                Cancelar
              </Button>

              <Button
                onClick={() =>
                  setIsModalOpen(false)
                }
              >
                Confirmar
              </Button>
            </>
          }
        >
          <p>
            Este componente servirá para
            confirmaciones y acciones que
            requieran atención del usuario.
          </p>
        </Modal>

        <Drawer
          open={isDrawerOpen}
          onOpenChange={setIsDrawerOpen}
          title="Tu carrito"
          description="Drawer base del e-commerce."
          side="right"
          size="md"
          footer={
            <Button
              fullWidth
              onClick={() =>
                setIsDrawerOpen(false)
              }
            >
              Continuar
            </Button>
          }
        >
          <p>
            Aquí aparecerán posteriormente
            los productos agregados al carrito.
          </p>
        </Drawer>
      </Container>
    </main>
  )
}