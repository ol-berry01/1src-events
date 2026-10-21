import { AccountView } from '@neondatabase/auth/react'

const AccountPage = async ( { params } : { params : Promise<{ path: string }> } )  => {
  return (
    <main
      className={ 'container p-4 md:p-6' }
    >
      <AccountView />
    </main>
  )
}

export default AccountPage