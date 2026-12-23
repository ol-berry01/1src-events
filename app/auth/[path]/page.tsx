import Container from '@/components/Container'
import { AuthView } from '@neondatabase/auth/react'

const AuthPage = async ( { params } : { params : Promise<{ path : string }> } ) => {
  const { path } = await params

  return (
    <Container
      bgColour={ 'bg-transparent' }
      yPadding={ 'pb-24' }
    >
      <main
        className={ 'h-full mx-auto flex grow flex-col justify-center items-center self-center gap-3' }
      >
        <AuthView 
          path={ path }
        />
      </main>
    </Container>
  )
}

export default AuthPage