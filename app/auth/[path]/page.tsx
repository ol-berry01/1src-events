import { AuthView } from '@neondatabase/auth/react'

const AuthPage = async ( { params } : { params : Promise<{ path : string }> } ) => {
  const { path } = await params

  return (
    <main
      className={ 'container mx-auto p-4 md:p-6 flex grow flex-col justify-center items-center self-center gap-3' }
    >
      <AuthView 
        path={ path }
      />
    </main>
  )
}

export default AuthPage