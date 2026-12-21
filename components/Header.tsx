import { UserButton } from '@neondatabase/auth/react'

import { getSession, isAdmin } from '@/lib/auth/server'

import Image from 'next/image'
import Link from 'next/link'

const Header = async () => {
  const session = await getSession()
  const admin = await isAdmin()
  const user = session?.data?.user.id

  return (
    <header
      className={ 'bg-[var(--surface)]/90 border-b !border-primary backdrop-blur' }
    >
      <div
        className={ 'w-full h-24 max-w-7xl mx-auto px-4 flex justify-between items-center' }
      >
        <Link
          href={ '/' }
          className={ 'text-sm font-semibold tracking-wide' }
        >
          <Image 
            src={ '/club-logo.jpg' }
            alt={ 'One Stride Run Club' }
            width={ 96 }
            height={ 96 }
          />
        </Link>

        <nav
          className={ 'w-full ml-12 flex items-center gap-4'}
        >
          { user && (
            <Link
              href={ '/dashboard' }
              className={ 'text-primary text-sm font-medium transition after:content-[""] after:bg-primary after:w-0 after:h-[2px] after:duration-300 after:block hover:after:w-full' }
            >
              Events
            </Link>
          ) }
          
          { admin && (
            <Link
              href={ '/attendance' }
              className={ 'text-primary text-sm font-medium after:content-[""] after:bg-primary after:w-0 after:h-[2px] after:duration-300 after:block hover:after:w-full' }
            >
              Leaderboard
            </Link>
          ) }

          <UserButton
            size={ 'icon' }
            className={ 'ml-auto' }
          />
        </nav>
      </div>
    </header>
  )
}

export default Header